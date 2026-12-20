import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Calendar, CheckCircle2, Moon, Sun, ArrowRight, ArrowLeft } from "lucide-react";

const screens = ["Onboarding", "Home", "Book Slot", "Confirmed"];

export default function MobileAppStudio() {
  const [screenIdx, setScreenIdx] = useState(0);
  const [appDark, setAppDark] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");
  const [pushVisible, setPushVisible] = useState(false);

  const slots = ["10:30 AM", "2:00 PM", "5:30 PM"];

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive Mobile Prototype</span>
            <h2>Swipe through onboarding, booking, dark mode, and push alerts</h2>
            <p>
              Tap through the 4-screen mobile journey, toggle light/dark app themes, and trigger a
              simulated push notification.
            </p>
          </div>
          <div className="svc-segmented" role="group" aria-label="Phone theme preview">
            <button type="button" aria-pressed={!appDark} onClick={() => setAppDark(false)}>
              <Sun size={13} aria-hidden="true" /> App Light
            </button>
            <button type="button" aria-pressed={appDark} onClick={() => setAppDark(true)}>
              <Moon size={13} aria-hidden="true" /> App Dark
            </button>
          </div>
        </div>

        <div className="app-proto-grid">
          <div className="app-proto-controls">
            <div className="web-control-group">
              <small>Application Screens</small>
              <div className="web-stage-list">
                {screens.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={screenIdx === i}
                    className={screenIdx === i ? "is-active" : ""}
                    onClick={() => setScreenIdx(i)}
                  >
                    <span>{i + 1}. {name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="web-control-group">
              <small>Push Notification Simulation</small>
              <button
                type="button"
                className="trad-qr-btn"
                onClick={() => setPushVisible((v) => !v)}
              >
                <Bell size={15} aria-hidden="true" />
                <span>{pushVisible ? "Dismiss notification" : "Send sample push alert"}</span>
              </button>
            </div>
          </div>

          <div className="app-phone-stage">
            <div className="app-phone-chassis">
              <span className="app-hw-btn app-hw-action" aria-hidden="true" />
              <span className="app-hw-btn app-hw-vol-up" aria-hidden="true" />
              <span className="app-hw-btn app-hw-vol-dn" aria-hidden="true" />
              <span className="app-hw-btn app-hw-power" aria-hidden="true" />
              <span className="app-hw-btn app-hw-cam" aria-hidden="true" />
              <span className="app-antenna app-ant-tl" aria-hidden="true" />
              <span className="app-antenna app-ant-tr" aria-hidden="true" />
              <span className="app-antenna app-ant-bl" aria-hidden="true" />
              <span className="app-antenna app-ant-br" aria-hidden="true" />
              <div className={appDark ? "app-phone-bezel is-dark" : "app-phone-bezel"}>
                <span className="app-speaker-slit" aria-hidden="true" />
                <div className="app-status-bar" aria-hidden="true">
                  <span>9:41</span>
                  <div className="app-dynamic-island">
                    <i className="app-island-cam" />
                  </div>
                  <div className="app-status-icons">
                    <i className="app-sig" />
                    <i className="app-bat" />
                  </div>
                </div>

              {pushVisible && (
                <motion.div
                  className="app-push-banner"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                >
                  <Bell size={14} aria-hidden="true" />
                  <div>
                    <strong>Booking Reminder</strong>
                    <span>Your {selectedSlot} slot is confirmed for tomorrow.</span>
                  </div>
                </motion.div>
              )}

              <div className="app-phone-screen">
                {screenIdx === 0 && (
                  <div className="app-scr">
                    <span className="app-pill">Step 1 · Onboarding</span>
                    <h3>Book in three taps—no long forms</h3>
                    <p>Saved preferences and instant slot availability for regular customers.</p>
                    <button type="button" className="app-cta" onClick={() => setScreenIdx(1)}>
                      Get Started <ArrowRight size={14} />
                    </button>
                  </div>
                )}

                {screenIdx === 1 && (
                  <div className="app-scr">
                    <span className="app-pill">Step 2 · Services</span>
                    <h3>Choose a consultation</h3>
                    <div className="app-list-card">
                      <strong>Strategy &amp; UX Review</strong>
                      <small>30 mins · Available today</small>
                    </div>
                    <div className="app-list-card">
                      <strong>Follow-up Session</strong>
                      <small>20 mins · Priority slot</small>
                    </div>
                    <button type="button" className="app-cta" onClick={() => setScreenIdx(2)}>
                      Select Time Slot <ArrowRight size={14} />
                    </button>
                  </div>
                )}

                {screenIdx === 2 && (
                  <div className="app-scr">
                    <span className="app-pill">Step 3 · Booking</span>
                    <h3>Pick a preferred time</h3>
                    <div className="app-slot-row">
                      {slots.map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={selectedSlot === s}
                          className={selectedSlot === s ? "app-slot is-active" : "app-slot"}
                          onClick={() => setSelectedSlot(s)}
                        >
                          <Calendar size={13} aria-hidden="true" /> {s}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="app-cta" onClick={() => setScreenIdx(3)}>
                      Confirm Booking <ArrowRight size={14} />
                    </button>
                  </div>
                )}

                {screenIdx === 3 && (
                  <div className="app-scr app-scr-done">
                    <CheckCircle2 size={36} className="app-done-icon" aria-hidden="true" />
                    <h3>Slot Confirmed</h3>
                    <p>Reserved for {selectedSlot}. Receipt and calendar invite sent.</p>
                    <button type="button" className="app-cta" onClick={() => setScreenIdx(0)}>
                      <ArrowLeft size={14} /> Restart Demo
                    </button>
                  </div>
                )}
              </div>
              <div className="app-home-indicator" aria-hidden="true" />
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
