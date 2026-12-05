# Gmail Permanent Wipe (Google Apps Script)

A Google Apps Script utility that permanently deletes **all** messages in a Gmail account, including messages in Spam and Trash, in batches of 500. It does not delete drafts or user-created labels.

> **Warning:** `Gmail.Users.Messages.batchDelete` permanently and irreversibly deletes messages—they do **not** go to Trash and cannot be recovered.

## How It Works

The `wipePermanently()` function in `WipeGmail.gs` runs a loop for up to 5 minutes (to stay under Apps Script's 6-minute execution limit):

1. Lists up to 500 message IDs at a time using `Gmail.Users.Messages.list('me', { maxResults: 500, includeSpamTrash: true })`.
2. Permanently deletes each batch with `Gmail.Users.Messages.batchDelete({ ids }, 'me')`.
3. Stops and logs `Done. Mailbox is empty.` when no messages remain, or logs `Time limit hit, run again.` if more batches are needed.

## Setup

1. Create a new Google Apps Script project and add `WipeGmail.gs` and `appsscript.json`.
2. Ensure the **Gmail API (`v1`)** Advanced Service is enabled (configured in `appsscript.json` under `dependencies.enabledAdvancedServices` with `userSymbol: "Gmail"`, `serviceId: "gmail"`, `version: "v1"`).

## Usage

1. Open the Apps Script editor and select `wipePermanently` from the function dropdown.
2. Click **Run** and authorize the requested Gmail permissions when prompted.
3. Check the **Execution log**. If it reports `Time limit hit, run again.`, re-run `wipePermanently` until it logs `Done. Mailbox is empty.`.