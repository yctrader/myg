import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockMembers } from '../../data/mockData';
import { 
  Users, 
  Calendar, 
  Target, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Dumbbell,
  MessageSquare,
  Star
} from 'lucide-react';

export function TrainerDashboard() {
  const myMembers = mockMembers.slice(0, 8); // Simulate trainer's assigned members
  const todaysSchedule = [
    { time: '09:00', member: 'John Smith', type: 'Personal Training', duration: 60 },
    { time: '10:30', member: 'Sarah Johnson', type: 'Consultation', duration: 30 },
    { time: '14:00', member: 'Mike Chen', type: 'Personal Training', duration: 60 },
    { time: '16:00', member: 'Emily Davis', type: 'Progress Review', duration: 45 },
    { time: '17:30', member: 'Group Class', type: 'HIIT Training', duration: 45 }
  ];

  const weeklyStats = [
    { day: 'Mon', sessions: 6, hours: 5.5 },
    { day: 'Tue', sessions: 4, hours: 3.5 },
    { day: 'Wed', sessions: 7, hours: 6.0 },
    { day: 'Thu', sessions: 5, hours: 4.5 },
    { day: 'Fri', sessions: 6, hours: 5.0 },
    { day: 'Sat', sessions: 3, hours: 2.5 },
    { day: 'Sun', sessions: 2, hours: 2.0 }
  ];

  const memberProgress = [
    { month: 'Aug', avgProgress: 75 },
    { month: 'Sep', avgProgress: 78 },
    { month: 'Oct', avgProgress: 82 },
    { month: 'Nov', avgProgress: 85 },
    { month: 'Dec', avgProgress: 88 }
  ];

  const recentAchievements = [
    { member: 'John Smith', achievement: 'Lost 5kg', date: '2024-12-08' },
    { member: 'Sarah Johnson', achievement: 'Bench Press 60kg', date: '2024-12-07' },
    { member: 'Mike Chen', achievement: '30-day streak', date: '2024-12-06' },
    { member: 'Emily Davis', achievement: 'First 5k run', date: '2024-12-05' }
  ];

  const totalMembers = myMembers.length;
  const activeMembers = myMembers.filter(m => m.status === 'active').length;
  const todaysSessions = todaysSchedule.length;
  const avgRating = 4.8;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers}</div>
            <p className="text-xs text-muted-foreground">
              {activeMembers} active members
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaysSessions}</div>
            <p className="text-xs text-muted-foreground">
              6.5 hours scheduled
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating}</div>
            <p className="text-xs text-muted-foreground">
              Based on 45 reviews
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">33</div>
            <p className="text-xs text-muted-foreground">
              sessions completed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule and Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Today's Schedule</CardTitle>
            <Button variant="outline" size="sm">
              View Calendar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaysSchedule.map((session, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{session.member}</p>
                      <p className="text-sm text-muted-foreground">{session.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{session.time}</p>
                    <p className="text-sm text-muted-foreground">{session.duration}min</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sessions" fill="hsl(var(--primary))" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Member Progress and Recent Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Member Progress Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Member Progress Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={memberProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 90]} />
                <Tooltip formatter={(value) => [`${value}%`, 'Average Progress']} />
                <Line 
                  type="monotone" 
                  dataKey="avgProgress" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Member Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAchievements.map((achievement, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium">{achievement.member}</p>
                      <p className="text-sm text-muted-foreground">{achievement.achievement}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {new Date(achievement.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Members */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Members</CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {myMembers.slice(0, 8).map((member) => (
              <div key={member.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-3 mb-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{member.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">{member.membershipPlan}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Workouts</span>
                    <span>{member.totalWorkouts}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Status</span>
                    <Badge 
                      variant={member.status === 'active' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {member.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Last Visit</span>
                    <span className="text-muted-foreground">
                      {member.lastVisit ? new Date(member.lastVisit).toLocaleDateString() : 'Never'}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2 mt-3">
                  <Button variant="outline" size="sm" className="flex-1">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    Message
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Dumbbell className="h-3 w-3 mr-1" />
                    Plan
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <Dumbbell className="h-6 w-6" />
              <span>Create Workout</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <Calendar className="h-6 w-6" />
              <span>Schedule Session</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>Track Progress</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center space-y-2">
              <MessageSquare className="h-6 w-6" />
              <span>Send Message</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}