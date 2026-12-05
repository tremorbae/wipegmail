function wipePermanently() {
  const start = Date.now();
  while (Date.now() - start < 5 * 60 * 1000) {
    const res = Gmail.Users.Messages.list('me', {
      maxResults: 500,
      includeSpamTrash: true
    });
    const ids = (res.messages || []).map(m => m.id);
    if (!ids.length) {
      Logger.log('Done. Mailbox is empty.');
      return;
    }
    Gmail.Users.Messages.batchDelete({ ids: ids }, 'me');
  }
  Logger.log('Time limit hit, run again.');
}
