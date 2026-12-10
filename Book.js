class Book {
  #pages;
  #title;
  #isHardcover;

  constructor(pages = 0, title = 'Без названия', isHardcover = false) {
    this.#pages = pages;
    this.#title = title;
    this.#isHardcover = isHardcover;
  }

  get pages() {
    return this.#pages;
  }

  set pages(value) {
    if (typeof value === 'number' && value >= 0) {
      this.#pages = value;
    }
  }

  get title() {
    return this.#title;
  }

  set title(value) {
    if (typeof value === 'string') {
      this.#title = value;
    }
  }

  get isHardcover() {
    return this.#isHardcover;
  }

  set isHardcover(value) {
    if (typeof value === 'boolean') {
      this.#isHardcover = value;
    }
  }

  #markAsHardcover() {
    this.#isHardcover = true;
  }

  show() {
    console.log({
      pages: this.#pages,
      title: this.#title,
      isHardcover: this.#isHardcover,
    });
  }

  delete() {
    Object.keys(this).forEach((key) => delete this[key]);
    Object.setPrototypeOf(this, null);
    Object.freeze(this);
  }

  copy() {
    return this;
  }

  static clone(book) {
    return new Book(book.pages, book.title, book.isHardcover);
  }
}
