export class NoItemsFoundError extends Error {
  constructor() {
    super('No items found')
    this.name = 'NoItemsFoundError'
  }
}
