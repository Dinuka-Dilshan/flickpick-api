/** Thrown when a search or lookup returns no matching results. Maps to a 404 response. */
export class NoItemsFoundError extends Error {
  constructor() {
    super('No items found')
    this.name = 'NoItemsFoundError'
  }
}
