export class Engine {
  constructor(params) {
    this.journal = params.journal;
    this.journal.info('initializing', params)
  }
}
