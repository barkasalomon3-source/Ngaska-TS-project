export class Registration {
    constructor(eventId, userEmail) {
        this.eventId = eventId;
        this.userEmail = userEmail;
    }
    static alreadyRegistered(registrations, eventId, email) {
        return registrations.some(r => r.eventId === eventId && r.userEmail === email);
    }
    static countForEvent(registrations, eventId) {
        return registrations.filter(r => r.eventId === eventId).length;
    }
    static addRegistration(event, email, registrations) {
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
