import { LOG_PRIORITY } from '../constants.js';

class Journal {
  #PRIORITIES = {
    log: [
      LOG_PRIORITY.LOG,
    ],
    warn : [
      LOG_PRIORITY.LOG,
      LOG_PRIORITY.WARN,
    ],
    error : [
      LOG_PRIORITY.LOG,
      LOG_PRIORITY.WARN,
      LOG_PRIORITY.MUTED,
    ],
    info : [
      LOG_PRIORITY.LOG,
      LOG_PRIORITY.WARN,
      LOG_PRIORITY.MUTED,
    ],
  }

  constructor(topic, priority = LOG_PRIORITY.MUTED) {
    this.topic = topic;
    this.priority = priority;
  }

  #report(type, ...message) {
    if (!this.#PRIORITIES[type].includes(this.priority)) return;

    console[type](
      `Journal#${this.topic} :`,
      ...message,
    );
  }

  info(...message) {
    this.#report('info', ...message)
  }

  log(...message) {
    this.#report('log', ...message)
  }

  warn(...message) {
    this.#report('warn', ...message)
  }
  
  error(...message) {
    this.#report('error', ...message)
  }
}

export class LogEngine {
  constructor(params) {
    this.priorities = params?.priorities ?? {};
  }

  getJournal(topic) {
    return new Journal(topic, this.priorities[topic])
  }
}

