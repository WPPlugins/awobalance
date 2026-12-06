=== AwoBalance ===
Contributors: awoscan
Tags: accounting, reconciliation, b2b, finance, statement
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 2.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Prepare B2B current account balance reconciliations (Cari Bakiyesi & BA/BS Mutabakat), aging summaries, and stamped A4 confirmation letters.

== Description ==

**AwoBalance 2.2.0** is a self-contained corporate B2B studio for WordPress (`WP Admin -> AwoBalance`).

= What AwoBalance Does =

AwoBalance streamlines monthly and quarterly B2B current account (Cari Hesap) and BA/BS invoice reconciliations, generating official stamped A4 reconciliation letters with one-click WhatsApp and email summaries.

= How to Configure and Use AwoBalance =

1. **Open the Studio:** After activating the plugin, click **AwoBalance** in the WordPress admin sidebar (requires `manage_options` capability).
2. **Configure Company Settings:** Enter your company title, tax office, tax ID (VKN), accounting contact email/phone, and upload your company logo and stamp in the Company Settings panel.
3. **Create or Select a Record:** Click **+ New Reconciliation** and enter the counterparty company name, tax ID, reconciliation period, debit/credit balance (Borç / Alacak), currency, and BA/BS document count.
4. **Calculate, Filter, and Manage Status:** Track counterparty confirmation statuses (Pending, Confirmed, Disputed) and record reconciliation notes or statement reference numbers.
5. **Save, Print A4 PDF, or Export:** Click **Save** to store records in WordPress, click **Print A4 Reconciliation Letter** to generate the official A4 confirmation document, or export to CSV / JSON.

= Key Features =

* **Live Two-Column Studio & Instant A4 Print Preview:** Edit your records on the left and preview the formatted A4 corporate document on the right (`@media print` ready).
* **100% Local WordPress Database Storage:** Stores workspace records safely inside `wp_options` (`awobalance_workspace_v1`) via Nonce-verified and capability-checked WordPress AJAX (`manage_options`).
* **CSV & Portable JSON Export / Import:** Export records to Excel-compatible CSV or portable JSON backup files at any time.
* **Adaptive Day / Night UI:** Supports automatic system theme detection as well as manual Light and Dark modes.

= External Services =

* **100% Local Default Operation:** By default in Free mode, AwoBalance runs 100% locally inside your WordPress site and makes **zero external HTTP requests**.
  * Terms & Privacy Policy: `https://awoscan.com/privacy`

= Privacy and Data Storage =

AwoBalance stores all records, company settings, and uploaded logos/stamps locally inside your own WordPress database (`wp_options` under `awobalance_workspace_v1`). No business records or customer data are sent to external servers. All stored options are automatically removed when the plugin is uninstalled (`uninstall.php`).

= Source Code =

All PHP, JavaScript, and CSS files in this plugin are distributed in human-readable, unminified source form directly inside the plugin directory (no external build tool or compiler is required):

* awobalance.php - WordPress admin studio, AJAX reconciliation storage, and A4 reconciliation letter renderer.

== Installation ==

1. Upload the `awobalance` folder to `/wp-content/plugins/` or upload the plugin ZIP file via **Plugins -> Add New -> Upload Plugin** in WordPress.
2. Activate **AwoBalance** through the **Plugins** menu in WordPress.
3. Click **AwoBalance** in the WordPress admin sidebar (`manage_options` capability required).
4. Configure your company header, add your first record, click **Save**, and use **Print A4 / PDF** to generate your document.

== Frequently Asked Questions ==

= Does AwoBalance require an external account or cloud subscription to work? =

No. AwoBalance runs locally inside WordPress out of the box with no external account required.

= Where is my data stored? =

All data is stored in your own WordPress database inside the `wp_options` table (`awobalance_workspace_v1`) and can be exported to JSON or CSV at any time.

= Can I print A4 documents or save them as PDF? =

Yes. Click the Print A4 button inside the studio to open your browser's native print dialog, where you can print directly to an A4 printer or choose "Save as PDF".

== Screenshots ==

1. AwoBalance main workspace editor and live A4 document preview.
2. Saved records list, status filter, and CSV/JSON export controls.
3. Company header, branding, and studio configuration panel.

== Changelog ==

= 2.2.0 =
* Added step-by-step configuration and usage documentation, Privacy and Data Storage section, and Source Code documentation in `readme.txt`.
* Unlocked all studio features locally inside WordPress with zero licensing or external endpoint requirements.

= 1.0.0 =
* Initial release of AwoBalance corporate studio for WordPress.
