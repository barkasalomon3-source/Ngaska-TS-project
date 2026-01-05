// A simple class to hold event information
export class Event {
  // Using 'public' is a shortcut to create properties automatically
  constructor(
    public id: number,
    public title: string,
    public description: string,
    public date: Date,
    public location: string,
    public category: string,
    public capacity: number
  ) {}

  // A simple method to check if the event date is in the past
  isPast(): boolean {
    return this.date < new Date();
  }
}