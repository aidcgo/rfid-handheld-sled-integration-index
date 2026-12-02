// Synthetic identifiers only; no RF or vendor SDK operations.
export class Inventory {
  #tags = new Set();
  constructor(sessionId) {
    if (typeof sessionId !== 'string' || !sessionId.trim()) throw new Error('Session required');
    this.sessionId=sessionId;
  }
  observe(tag) {
    if (typeof tag !== 'string' || !tag.length || tag.length > 512) throw new Error('Invalid identifier');
    const isNew=!this.#tags.has(tag);
    this.#tags.add(tag);
    return {sessionId:this.sessionId,isNew,uniqueCount:this.#tags.size};
  }
}
