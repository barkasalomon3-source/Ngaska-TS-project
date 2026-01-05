// A simple class to hold event information
export class Event {
    // Using 'public' is a shortcut to create properties automatically
    constructor(id, title, description, date, location, category, capacity) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.date = date;
        this.location = location;
        this.category = category;
        this.capacity = capacity;
    }
    // A simple method to check if the event date is in the past
    isPast() {
        return this.date < new Date();
    }
}
