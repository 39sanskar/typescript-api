// Exclude: In a function that can accept several types of inputs but you want to exclude specific types from being passed to it.

type Event = "click" | "scroll" | "mousemove";
type ExcludeEvent = Exclude<Event, "scroll">; // it pick 'click' | 'mousemove'

const handleEvent = (event: ExcludeEvent) => {
  console.log(`Handling event: ${event}`);
}

handleEvent('click');
// handleEvent('scroll'); // Argument of type '"scroll"' is not assignable to parameter of type 'ExcludeEvent'.
handleEvent("mousemove");


