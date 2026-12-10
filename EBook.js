class EBook extends Book {
  #isDownloadable;

  constructor(pages = 0, title = 'Без названия', isHardcover = false, isDownloadable = true) {
    super(pages, title, isHardcover);
    this.#isDownloadable = isDownloadable;
  }

  get isDownloadable() {
    return this.#isDownloadable;
  }

  set isDownloadable(value) {
    if (typeof value === 'boolean') {
      this.#isDownloadable = value;
    }
  }

  show() {
    console.log({
      pages: this.pages,
      title: this.title,
      isHardcover: this.isHardcover,
      isDownloadable: this.#isDownloadable,
    });
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(ebook) {
    return new EBook(ebook.pages, ebook.title, ebook.isHardcover, ebook.isDownloadable);
  }
}
