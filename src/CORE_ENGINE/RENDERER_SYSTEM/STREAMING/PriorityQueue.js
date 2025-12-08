export class PriorityQueue {
  constructor(compare = (a, b) => b.priority - a.priority) {
    this.items = [];
    this.compare = compare;
  }

  push(item) {
    this.items.push(item);
    this.items.sort(this.compare);
  }

  pop() {
    return this.items.shift() || null;
  }

  peek() {
    return this.items[0] || null;
  }

  isEmpty() {
    return this.items.length === 0;
  }

  remove(predicate) {
    const index = this.items.findIndex(predicate);
    if (index === -1) return null;
    return this.items.splice(index, 1)[0];
  }

  clear() {
    this.items = [];
  }
}
