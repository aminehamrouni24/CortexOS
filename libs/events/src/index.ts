export interface Event {
  id: string;
  type: string;
  timestamp: Date;
  payload: Record<string, unknown>;
}

export enum EventType {
  USER_CREATED = 'user.created',
  USER_UPDATED = 'user.updated',
  USER_DELETED = 'user.deleted',
  WORKFLOW_CREATED = 'workflow.created',
  WORKFLOW_UPDATED = 'workflow.updated',
  DOCUMENT_UPLOADED = 'document.uploaded',
  DOCUMENT_PROCESSED = 'document.processed',
  AI_TASK_STARTED = 'ai.task.started',
  AI_TASK_COMPLETED = 'ai.task.completed',
}

export interface EventHandler {
  handle(event: Event): Promise<void>;
}
