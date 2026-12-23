import { CalendarCheck, Clock, FileText, MapPin, PhoneForwarded, UserCheck } from 'lucide-react';

// Illustrative scenarios, not customer testimonials.
const calls = [
  { type: 'Urgent repair', icon: MapPin, caller: 'My kitchen sink is leaking. Can someone come today?', reply: 'I can help. What is the address? I will check today’s availability.', result: 'Visit request captured' },
  { type: 'Booking', icon: CalendarCheck, caller: 'I need to move my appointment to Friday.', reply: 'Sure. Would Friday morning or afternoon suit you better?', result: 'New time requested' },
  { type: 'After hours', icon: Clock, caller: 'Are you still open? I did not expect anyone to pick up.', reply: 'The team is away, but I can take the details for the morning.', result: 'Message ready for the team' },
  { type: 'New lead', icon: UserCheck, caller: 'I am looking for a quote for two properties.', reply: 'Happy to. Where are they, and when would you like to start?', result: 'Lead details collected' },
  { type: 'Common question', icon: FileText, caller: 'What do I need to bring to my first visit?', reply: 'I will go through the checklist your team approved.', result: 'Answer given' },
  { type: 'Human handoff', icon: PhoneForwarded, caller: 'This is complicated. Can I speak to a person?', reply: 'Of course. I will pass on what you have told me so you do not repeat it.', result: 'Handed to your team' },
];

export function Reviews() {
  return (
    <section id="reviews" className="rin-section rin-reviews">
      <div className="rin-container">
        <div className="rin-overline">
          <span>05 / EXAMPLE CALLS</span>
          <span>THE DIFFERENCE IS IN THE DETAILS</span>
        </div>
        <div className="rin-heading-row">
          <h2>What a good first answer<br /><em>sounds like.</em></h2>
          <p>Six illustrative calls showing how Heyrin is designed to respond.</p>
        </div>
        <div className="rin-call-grid">
          {calls.map(({ type, icon: Icon, caller, reply, result }) => (
            <article className="rin-call-card" key={type}>
              <header><span className="rin-call-icon"><Icon size={16} aria-hidden="true" /></span><span>{type}</span></header>
              <p className="rin-call-caller"><small>Caller</small>{caller}</p>
              <p className="rin-call-reply"><small>Heyrin</small>{reply}</p>
              <footer>{result}</footer>
            </article>
          ))}
        </div>
        <div className="rin-review-bottom">
          <span className="rin-mini-label">EXAMPLE SCENARIOS</span>
          <a href="#contact" className="rin-text-link">Design your customer experience <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
