import { RequestState } from './StreamingStates.js';

export class StreamingRequest {
  constructor(url, priority, options, resolve, reject) {
    this.url = url;
    this.priority = priority;
    this.options = options || {};

    this.state = RequestState.PENDING;
    this.controller = new AbortController();
    this.signal = this.controller.signal;

    this.resolve = resolve;
    this.reject = reject;

    this.bytesReceived = 0;
    this.totalBytes = 0;
    this.timestamp = performance.now();
  }

  cancel() {
    if (this.state === RequestState.COMPLETED) return;
    if (this.state === RequestState.CANCELLED) return;

    this.state = RequestState.CANCELLED;
    this.controller.abort();
    this.reject(new Error(`Request cancelled for ${this.url}`));
  }
}
