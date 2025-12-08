export const RequestState = {
  PENDING: 'pending',
  DOWNLOADING: 'downloading',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled'
};

export const StreamingPriority = {
  CRITICAL: 1000,
  HIGH: 500,
  MEDIUM: 250,
  LOW: 100,
  BACKGROUND: 50,
  IDLE: 1
};
