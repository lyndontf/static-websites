// The browser runs a CMS page's own scripts while it reads the page; CmsHtmlRenderer and CmsHtmlPage run the ones it did
// not (after a click from another page). Each script notes that it has run, so none runs twice: with two listeners, one
// tap on the phone menu button opened the menu and closed it again.
export const noteWhenRun = (html: string): string =>
  html.replace(/<script>/g, () => '<script>document.currentScript.setAttribute("data-executed","true");');
