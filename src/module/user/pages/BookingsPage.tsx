import { Header } from '../components/Header';
import { mockBookings } from '../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Home, Building2, CheckCircle, XCircle } from 'lucide-react';

export function BookingsPage() {
  const upcomingBookings = mockBookings.filter((b) => b.status === 'upcoming');
  const pastBookings = mockBookings.filter((b) => b.status === 'completed');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return Clock;
      case 'completed':
        return CheckCircle;
      case 'cancelled':
        return XCircle;
      default:
        return Calendar;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'text-yellow-400';
      case 'completed':
        return 'text-green-400';
      case 'cancelled':
        return 'text-red-400';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />

      <main className="px-4 py-4 space-y-6">
        {/* Tab Switcher */}
        <div className="flex gap-2 border-b border-border">
          <button className="pb-2 px-4 border-b-2 border-primary text-primary font-medium text-sm">
            Upcoming
          </button>
          <button className="pb-2 px-4 text-muted-foreground text-sm">Past</button>
        </div>

        {/* Upcoming Bookings */}
        {upcomingBookings.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-4">Upcoming Appointments</h3>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => {
                const StatusIcon = getStatusIcon(booking.status);
                return (
                  <Card key={booking.id} className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {booking.type === 'at-home' ? (
                              <Home className="w-4 h-4 text-primary" />
                            ) : (
                              <Building2 className="w-4 h-4 text-primary" />
                            )}
                            <CardTitle className="text-base">{booking.service}</CardTitle>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {booking.salonName}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{booking.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{booking.time}</span>
                            </div>
                          </div>
                        </div>
                        <StatusIcon className={`w-5 h-5 ${getStatusColor(booking.status)}`} />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          Reschedule
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Past Bookings */}
        {pastBookings.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-4">Past Appointments</h3>
            <div className="space-y-4">
              {pastBookings.map((booking) => {
                const StatusIcon = getStatusIcon(booking.status);
                return (
                  <Card key={booking.id} className="opacity-75">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {booking.type === 'at-home' ? (
                              <Home className="w-4 h-4 text-primary" />
                            ) : (
                              <Building2 className="w-4 h-4 text-primary" />
                            )}
                            <CardTitle className="text-base">{booking.service}</CardTitle>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {booking.salonName}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{booking.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{booking.time}</span>
                            </div>
                          </div>
                        </div>
                        <StatusIcon className={`w-5 h-5 ${getStatusColor(booking.status)}`} />
                      </div>
                      <Button size="sm" variant="outline" className="w-full">
                        Book Again
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Empty State */}
        {upcomingBookings.length === 0 && pastBookings.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">No bookings yet</p>
            <Button>Book Your First Appointment</Button>
          </div>
        )}
      </main>
    </div>
  );
}

