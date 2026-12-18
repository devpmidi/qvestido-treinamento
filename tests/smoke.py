"""Teste local do portal demo. Requer Python Playwright e Chromium."""
from playwright.sync_api import sync_playwright
import json, os
from pathlib import Path
base=Path(__file__).resolve().parents[1]
seed=json.loads((base/'site/assets/seed.js').read_text().split('=',1)[1].strip().rstrip(';'))
assert len(seed['modules'])==6
assert sum(c['kind']=='message' for c in seed['entries'])==10
assert all(c['published'] for c in seed['entries'])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('https://cdn.jsdelivr.net/**',lambda r:r.abort())
    page.goto('http://localhost:8765')
    page.locator('.hero h1').wait_for()
    assert page.locator('.module').count()==6
    page.screenshot(path='/tmp/qva-desktop.png',full_page=True)
    page.locator('nav a[href="#message"]').click()
    assert page.locator('.listline').count()==10
    page.locator('.listline').filter(has_text='Liberação de vale-compra').click()
    page.locator('[data-field="Nome"]').fill('Cliente Teste')
    page.locator('[data-field="Valor"]').fill('100,00')
    page.locator('[data-field="Código"]').fill('TESTE')
    assert 'Cliente Teste' in page.locator('#message-preview').inner_text()
    assert 'discount/TESTE' in page.locator('#message-preview').inner_text()
    page.locator('#clear-msg').click()
    assert '[Nome]' in page.locator('#message-preview').inner_text()
    page.locator('nav a[href="#checklist"]').click()
    page.locator('.listline').first.click()
    page.locator('#complete').click()
    assert 'Conclua todos' in page.locator('#toast').inner_text()
    for c in page.locator('.task').all():
        c.check()
    page.locator('#complete').click()
    page.wait_for_function("document.querySelector('#complete')?.disabled")
    page.locator('nav a[href="#progresso"]').click()
    assert '1 de 4 conteúdos concluídos' in page.locator('main').inner_text()
    page.reload()
    assert '1 de 4 conteúdos concluídos' in page.locator('main').inner_text()
    page.locator('#global-search').fill('ativação')
    page.wait_for_function("location.hash === '#busca'")
    assert page.locator('.listline').count()>=2
    page.locator('#admin-link').click()
    assert page.locator('#login-form button').is_disabled()
    page.set_viewport_size({'width':390,'height':844})
    page.goto('http://localhost:8765/#inicio')
    page.locator('.hero').wait_for()
    page.screenshot(path='/tmp/qva-mobile.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('#menu-btn').click()
    assert 'open' in page.locator('#sidebar').get_attribute('class')
    assert not errors,errors
    browser.close()
print('OK: 6 módulos, 10 mensagens públicas, personalização, checklist, progresso persistente, busca, login demo bloqueado e layout móvel.')
