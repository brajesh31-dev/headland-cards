import os
import sys
from playwright.sync_api import sync_playwright, expect

ORIGIN = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765'
DEMO = ORIGIN+'/expand-image-cards/full.html'
with sync_playwright() as p:
    kw = {'executable_path': os.environ['CHROMIUM_PATH']} if os.getenv('CHROMIUM_PATH') else {}
    browser = p.chromium.launch(**kw)
    page = browser.new_page(viewport={'width':1360,'height':900})
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(DEMO)
    host=page.locator('expand-image-cards')
    cards=host.locator('[data-card]')
    c0=cards.nth(0)
    c1=cards.nth(1)
    c2=cards.nth(2)
    expect(c0.get_by_role('button')).to_have_attribute('aria-expanded','true')
    assert c0.bounding_box()['width'] > c1.bounding_box()['width'] * 2.1
    assert host.locator('img').evaluate_all('(imgs) => imgs.every(i => i.complete && i.naturalWidth === 720)')
    c1.get_by_role('button').click()
    expect(c1.get_by_role('link')).to_be_visible()
    expect(c0.locator('[data-detail]')).to_have_attribute('aria-hidden','true')
    c1.get_by_role('button').press('ArrowRight')
    expect(c2.get_by_role('button')).to_be_focused()
    expect(c2.get_by_role('button')).to_have_attribute('aria-expanded','true')
    c2.get_by_role('link').click()
    expect(page).to_have_url(DEMO+'#light-notes')
    assert not errors, errors
    mobile=browser.new_page(viewport={'width':390,'height':844}, has_touch=True, is_mobile=True, reduced_motion='reduce')
    mobile.goto(DEMO)
    cards=mobile.locator('[data-card]')
    assert cards.nth(1).bounding_box()['y'] > cards.nth(0).bounding_box()['y']
    expect(mobile.get_by_role('button',name='Pause motion')).to_be_hidden()
    cards.nth(1).get_by_role('button').tap()
    assert cards.nth(1).bounding_box()['height'] > cards.nth(0).bounding_box()['height'] * 2.5
    home=browser.new_page(viewport={'width':1360,'height':900})
    home.goto(ORIGIN+'/')
    home.locator('#expand-image-cards iframe').scroll_into_view_if_needed()
    frame=home.frame_locator('#expand-image-cards iframe')
    expect(frame.get_by_role('button',name='Select Lowwater Harbor')).to_have_attribute('aria-expanded','true',timeout=8000)
    frame.get_by_role('button',name='Pause motion').click()
    expect(frame.get_by_role('button',name='Resume motion')).to_have_attribute('aria-pressed','true')
    frame.get_by_role('button',name='Select North Light').click()
    expect(frame.get_by_role('link',name='Read field note')).to_have_attribute('href','./full.html#light-notes')
    assert not errors, errors
    tide=browser.new_page(viewport={'width':1360,'height':900})
    tide.goto(ORIGIN+'/tide-archive/full.html')
    plates=tide.locator('[data-plate]')
    expect(plates.nth(0)).to_have_attribute('aria-pressed','true')
    assert plates.nth(0).bounding_box()['width'] > plates.nth(1).bounding_box()['width'] * 4.6
    assert tide.locator('tide-archive img').evaluate_all('(imgs) => imgs.every(i => i.complete && i.naturalWidth === 640)')
    plates.nth(2).hover()
    expect(plates.nth(2)).to_have_attribute('aria-pressed','true')
    plates.nth(2).focus()
    plates.nth(2).press('End')
    expect(plates.nth(4)).to_have_attribute('aria-pressed','true')
    expect(plates.nth(4)).to_be_focused()
    mobile.goto(ORIGIN+'/tide-archive/full.html')
    small=mobile.locator('[data-plate]')
    small.nth(1).tap()
    expect(small.nth(1)).to_have_attribute('aria-pressed','true')
    expect(small.nth(1)).to_have_accessible_description('A nacre spiral worn smooth by water and sand.')
    quay=browser.new_page(viewport={'width':1360,'height':900},reduced_motion='reduce')
    quay.goto(ORIGIN+'/quay-notes/full.html')
    rows=quay.locator('quay-notes [data-row]')
    expect(rows.nth(0).get_by_role('button')).to_have_attribute('aria-expanded','false')
    rows.nth(0).get_by_role('button').click()
    expect(rows.nth(0).locator('strong')).to_have_text('east gate')
    expect(rows.nth(0).locator('em').nth(0)).to_have_text('first light')
    rows.nth(0).get_by_role('button').press('ArrowDown')
    expect(rows.nth(1).get_by_role('button')).to_be_focused()
    rows.nth(1).get_by_role('button').press('Enter')
    expect(rows.nth(1).get_by_role('button')).to_have_attribute('aria-expanded','true')
    expect(rows.nth(0).locator('[data-answer]')).to_have_attribute('aria-hidden','true')
    rows.nth(1).get_by_role('button').press('Enter')
    expect(rows.nth(1).get_by_role('button')).to_have_attribute('aria-expanded','false')
    print('Desktop width reflow, keyboard and CTA; mobile touch and reduced motion; inline timed playback and manual controls verified.')
