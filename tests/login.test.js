import {expect, test} from "@playwright/test"


const url = 'https://szit.hu/m/testorebe'

test('Belépés után a h1 tartalma', async ({page}) => {
    await page.goto(url)
    await page.getByRole('link', {name:'Belépés'}).click()
    const h1Element = page.locator('h1')
    await expect(h1Element).toContainText('Belépés')
})

test('', async ({page}) => {
    await page.goto(url)
    await page.getByRole('link', {name:'Belépés'}).click()
  

    await page.locator('#username').fill('admin')
    await page.locator('#password').fill('titok')
    // await page.getByRole('textbox',{name: 'password'}).fill('titok')
    await page.locator('button').click()
    // await page.locator('text=Belépés').click()
    const h1Element = page.locator('h1')
    await expect(h1Element).toContainText('Termékek')
})