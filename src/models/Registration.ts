import { Event } from "./Event";

export class Registration {
  constructor(
    public eventId: number,
    public userEmail: string
  ) {}

  static alreadyRegistered(
    registrations: Registration[],
    eventId: number,
    email: string
  ): boolean {
    return registrations.some(
      r => r.eventId === eventId && r.userEmail === email
    );
  }

  static countForEvent(
    registrations: Registration[],
    eventId: number
  ): number {
    return registrations.filter(r => r.eventId === eventId).length;
  }

  static addRegistration(
    event: Event,
    email: string,
    registrations: Registration[]
  ): string {
    if (event.isPast()) {
      return "❌ This event has already passed.";
    }

    if (this.countForEvent(registrations, event.id) >= event.capacity) {
      return "❌ This event is full.";
    }

    if (this.alreadyRegistered(registrations, event.id, email)) {
      return "❌ You are already registered for this event.";
    }

    registrations.push(new Registration(event.id, email));
    return "✅ Registration successful!";
  }
}