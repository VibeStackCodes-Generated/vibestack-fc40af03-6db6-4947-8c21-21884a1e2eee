import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, User, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const schedule: Record<string, Array<{ time: string; name: string; trainer: string; room: string; type: string; duration: string }>> = {
  Monday: [
    { time: '6:00 AM', name: 'Power Lift', trainer: 'Marcus J.', room: 'Main Floor', type: 'Strength', duration: '60 min' },
    { time: '7:30 AM', name: 'Morning HIIT', trainer: 'Sarah C.', room: 'Studio A', type: 'HIIT', duration: '45 min' },
    { time: '12:00 PM', name: 'Lunch Burn', trainer: 'David O.', room: 'Studio B', type: 'Cardio', duration: '30 min' },
    { time: '5:30 PM', name: 'Vinyasa Flow', trainer: 'Elena R.', room: 'Studio C', type: 'Yoga', duration: '60 min' },
    { time: '7:00 PM', name: 'Beast Mode', trainer: 'Marcus J.', room: 'Main Floor', type: 'Strength', duration: '75 min' },
  ],
  Tuesday: [
    { time: '6:00 AM', name: 'Spin & Sweat', trainer: 'Sarah C.', room: 'Spin Room', type: 'Cardio', duration: '45 min' },
    { time: '9:00 AM', name: 'Bodybuilding 101', trainer: 'David O.', room: 'Main Floor', type: 'Strength', duration: '60 min' },
    { time: '12:00 PM', name: 'Express Core', trainer: 'Elena R.', room: 'Studio A', type: 'Core', duration: '30 min' },
    { time: '6:00 PM', name: 'Boxing Basics', trainer: 'Marcus J.', room: 'Studio B', type: 'Boxing', duration: '60 min' },
    { time: '7:30 PM', name: 'Stretch & Recover', trainer: 'Elena R.', room: 'Studio C', type: 'Recovery', duration: '45 min' },
  ],
  Wednesday: [
    { time: '6:00 AM', name: 'Power Lift', trainer: 'Marcus J.', room: 'Main Floor', type: 'Strength', duration: '60 min' },
    { time: '8:00 AM', name: 'Tabata Fire', trainer: 'Sarah C.', room: 'Studio A', type: 'HIIT', duration: '30 min' },
    { time: '12:00 PM', name: 'Lunch Burn', trainer: 'David O.', room: 'Studio B', type: 'Cardio', duration: '30 min' },
    { time: '5:00 PM', name: 'Yoga Sculpt', trainer: 'Elena R.', room: 'Studio C', type: 'Yoga', duration: '60 min' },
    { time: '7:00 PM', name: 'Functional Fitness', trainer: 'Sarah C.', room: 'Main Floor', type: 'Functional', duration: '60 min' },
  ],
  Thursday: [
    { time: '6:00 AM', name: 'Spin & Sweat', trainer: 'Sarah C.', room: 'Spin Room', type: 'Cardio', duration: '45 min' },
    { time: '9:00 AM', name: 'Hypertrophy Lab', trainer: 'David O.', room: 'Main Floor', type: 'Strength', duration: '75 min' },
    { time: '12:00 PM', name: 'Express Core', trainer: 'Elena R.', room: 'Studio A', type: 'Core', duration: '30 min' },
    { time: '6:00 PM', name: 'Kickboxing', trainer: 'Marcus J.', room: 'Studio B', type: 'Boxing', duration: '60 min' },
    { time: '7:30 PM', name: 'Yin Yoga', trainer: 'Elena R.', room: 'Studio C', type: 'Yoga', duration: '60 min' },
  ],
  Friday: [
    { time: '6:00 AM', name: 'Friday Grind', trainer: 'Marcus J.', room: 'Main Floor', type: 'Strength', duration: '60 min' },
    { time: '7:30 AM', name: 'Cardio Blast', trainer: 'Sarah C.', room: 'Studio A', type: 'HIIT', duration: '45 min' },
    { time: '12:00 PM', name: 'Power Yoga', trainer: 'Elena R.', room: 'Studio C', type: 'Yoga', duration: '60 min' },
    { time: '5:00 PM', name: 'Full Body Burn', trainer: 'David O.', room: 'Studio B', type: 'Functional', duration: '60 min' },
  ],
  Saturday: [
    { time: '8:00 AM', name: 'Weekend Warrior', trainer: 'Marcus J.', room: 'Main Floor', type: 'Strength', duration: '90 min' },
    { time: '10:00 AM', name: 'Community HIIT', trainer: 'Sarah C.', room: 'Studio A', type: 'HIIT', duration: '45 min' },
    { time: '11:30 AM', name: 'Restorative Yoga', trainer: 'Elena R.', room: 'Studio C', type: 'Yoga', duration: '60 min' },
  ],
  Sunday: [
    { time: '9:00 AM', name: 'Sunday Stretch', trainer: 'Elena R.', room: 'Studio C', type: 'Recovery', duration: '60 min' },
    { time: '10:30 AM', name: 'Open Gym', trainer: 'David O.', room: 'Main Floor', type: 'Open', duration: '120 min' },
  ],
};

const typeColors: Record<string, string> = {
  Strength: 'bg-red-500/20 text-red-400 border-red-500/30',
  HIIT: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Cardio: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Yoga: 'bg-green-500/20 text-green-400 border-green-500/30',
  Recovery: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Boxing: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Core: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  Functional: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  Open: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function ScheduleSection() {
  const [activeDay, setActiveDay] = useState('Monday');

  return (
    <section id="schedule" className="py-24 lg:py-32 bg-gradient-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Weekly Timetable</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Class <span className="text-gradient">Schedule</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Find the perfect class for your schedule. New members get their first week free.
          </p>
        </motion.div>

        <div className="flex overflow-x-auto gap-2 mb-8 pb-2 scrollbar-hide">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeDay === day
                  ? 'bg-gradient-fire text-white'
                  : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          {schedule[activeDay]?.map((cls, index) => (
            <motion.div
              key={`${cls.name}-${cls.time}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-card border border-border rounded-xl p-4 lg:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-4 sm:w-32">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span className="font-mono text-sm font-semibold">{cls.time}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-bold text-lg">{cls.name}</h4>
                  <Badge variant="outline" className={`text-xs ${typeColors[cls.type] || ''}`}>
                    {cls.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-1 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {cls.trainer}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {cls.room}
                  </span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground font-medium">{cls.duration}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
