import type { Locator } from '@playwright/test';
import { createPerson, createRoom, expect, roomButton, sendMessage, test } from './support.ts';

/** Every popup, modal or not, closes on a click outside it, like on Esc. */
test('popups and dialogs close on a click outside', async ({ desktop }) => {
  const room = await createRoom('Sofa');
  const page = await desktop.signedIn(await createPerson('Leyla Test'));
  await roomButton(page, room.name).click();
  /**
   * A click far from every popup and dialog (the middle of the window's bottom edge) closes
   * `popup`. Radix starts listening for outside clicks a tick after opening, sooner than a person
   * could click, so this clicks again until it closes.
   */
  const closesOnOutsideClick = async (popup: Locator) => {
    // The e2e code has no DOM types; the window's size, read in the page.
    const { width, height } = await page.evaluate(() => {
      const view = globalThis as unknown as { innerWidth: number; innerHeight: number };
      return { width: view.innerWidth, height: view.innerHeight };
    });
    await expect(async () => {
      await page.mouse.click(width / 2, height - 30);
      await expect(popup).toBeHidden({ timeout: 500 });
    }).toPass({ timeout: 5000 });
  };

  // A modal dialog.
  await page.getByTestId('current-user').click();
  await page.getByRole('menuitem', { name: 'Profili düzenle' }).click();
  const profile = page.getByRole('dialog', { name: 'Profil' });
  await expect(profile).toBeVisible();
  await closesOnOutsideClick(profile);

  // A popover: the room's notification settings.
  await page.getByTestId('room-prefs').click();
  const prefs = page.getByRole('dialog', { name: 'Bildirimler' });
  await expect(prefs).toBeVisible();
  await closesOnOutsideClick(prefs);

  // A menu: the room's "⋯" in the sidebar; choosing an item closes it too.
  const row = page.locator('.room-row', { has: roomButton(page, room.name) });
  await roomButton(page, room.name).hover();
  await row.getByTestId('room-menu').click();
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  await closesOnOutsideClick(menu);
  await roomButton(page, room.name).hover();
  await row.getByTestId('room-menu').click();
  await page.getByRole('menuitem', { name: 'Favorilere ekle' }).click();
  await expect(menu).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Favoriler' })).toBeVisible();

  // Settings, from the gear.
  await page.getByTestId('open-settings').click();
  const settings = page.getByTestId('settings');
  await expect(settings).toBeVisible();
  await closesOnOutsideClick(settings);
});

/**
 * The app breaks no Content Security Policy rule, from the moment the page loads through opening
 * menus and dialogs. Each would show only in the built app, as dev mode allows inline styles:
 * - Radix locks the page's scroll with a `<style>` element, allowed by the page's nonce
 *   (main/app-protocol.ts, renderer/src/csp-nonce.ts);
 * - Sonner would inject its stylesheet as a `<style>` (patched out: patches/sonner@2.0.8.patch);
 * - Vite would inline small fonts as data: URLs (kept as files: electron.vite.config.ts).
 */
test('the app keeps to the Content Security Policy', async ({ desktop }) => {
  const person = await createPerson('Leyla Test');
  const room = await createRoom('Balkon');
  await sendMessage(person, room.id, 'Silinecek mesaj');
  const page = await desktop.signedIn(person);
  // Listens from the start of every page load; then loads the page again. The e2e code has no
  // DOM types: what the page needs of them, typed here.
  await desktop
    .appOf(page)
    .context()
    .addInitScript(() => {
      const view = globalThis as unknown as {
        cspViolations: string[];
        addEventListener: (
          type: string,
          listener: (e: { violatedDirective: string; blockedURI: string; sample: string }) => void,
        ) => void;
      };
      view.cspViolations = [];
      view.addEventListener('securitypolicyviolation', (e) => {
        view.cspViolations.push(`${e.violatedDirective}: ${e.blockedURI} ${e.sample}`);
      });
    });
  await page.reload();
  await page.getByTestId('current-user').filter({ hasText: person.displayName }).waitFor();

  // A menu (Radix DropdownMenu, modal) and a dialog (Radix Dialog), from the user menu.
  await page.getByTestId('current-user').click();
  await page.getByRole('menuitem', { name: 'Profili düzenle' }).click();
  const profile = page.getByRole('dialog', { name: 'Profil' });
  await expect(profile).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(profile).toBeHidden();

  // "Are you sure?" (Radix AlertDialog), on deleting a message.
  await roomButton(page, room.name).click();
  const message = page.getByTestId('message').filter({ hasText: 'Silinecek mesaj' });
  await message.hover();
  await message.getByRole('button', { name: 'Sil' }).click();
  const confirm = page.getByTestId('confirm');
  await expect(confirm).toBeVisible();
  await confirm.getByRole('button', { name: 'Vazgeç' }).click();
  await expect(confirm).toBeHidden();

  const violations = await page.evaluate(
    () => (globalThis as unknown as { cspViolations: string[] }).cspViolations,
  );
  expect(violations).toEqual([]);
});
