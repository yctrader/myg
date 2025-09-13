import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockWorkouts, mockProgressData, analyticsData } from '../../data/mockData';
import { 
  Calendar, 
  Target, 
  TrendingUp, 
  Dumbbell, 
  Clock, 
  Flame,
  CheckCircle,
  PlayCircle,
  Award,
  Users
} from 'lucide-react';

export function MemberDashboard() {
  const { user } = useAuth();

  if (!user) return null;

  const completedWorkouts = mockWorkouts.filter(w => w.completed).length;
  const totalWorkouts = mockWorkouts.length;
  const thisWeekWorkouts = 4;
  const targetWorkouts = 5;
  const currentStreak = 7;

  const recentWorkouts = mockWorkouts.slice(0, 3);
  const latestProgress = mockProgressData[mockProgressData.length - 1];
  const previousProgress = mockProgressData[mockProgressData.length - 2];

  const workoutData = [
    { name: 'Mon', workouts: 1, calories: 320 },
    { name: 'Tue', workouts: 0, calories: 0 },
    { name: 'Wed', workouts: 1, calories: 280 },
    { name: 'Thu', workouts: 1, calories: 450 },
    { name: 'Fri', workouts: 1, calories: 380 },
    { name: 'Sat', workouts: 0, calories: 0 },
    { name: 'Sun', workouts: 0, calories: 0 }
  ];

  const achievements = [
    { title: '7-Day Streak', icon: '🔥', description: 'Workout 7 days in a row', earned: true },
    { title: 'First Month', icon: '🏆', description: 'Complete your first month', earned: true },
    { title: 'Weight Loss', icon: '⚖️', description: 'Lose 5kg', earned: true },
    { title: 'Strength Gain', icon: '💪', description: 'Increase bench press by 20kg', earned: false },
    { title: 'Consistency', icon: '📅', description: 'Workout 4x/week for a month', earned: true },
    { title: 'Cardio King', icon: '🏃', description: 'Complete 50 cardio sessions', earned: false }
  ];

  const membershipDaysLeft = user.membershipEndDate 
    ? Math.ceil((new Date(user.membershipEndDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">
                You're on a {currentStreak}-day workout streak! Keep it up! 🔥
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">{thisWeekWorkouts}/{targetWorkouts}</div>
              <p className="text-sm text-muted-foreground">This week's goal</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedWorkouts}</div>
            <p className="text-xs text-muted-foreground">
              +3 from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStreak} days</div>
            <p className="text-xs text-muted-foreground">
              Personal best!
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weight Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {latestProgress?.weight ? `${latestProgress.weight}kg` : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              {previousProgress && latestProgress ? 
                `${latestProgress.weight! - previousProgress.weight! > 0 ? '+' : ''}${(latestProgress.weight! - previousProgress.weight!).toFixed(1)}kg` :
                'No data'
              }
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Membership</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{membershipDaysLeft}</div>
            <p className="text-xs text-muted-foreground">
              days remaining
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Weekly Goal</span>
                  <span>{thisWeekWorkouts}/{targetWorkouts} workouts</span>
                </div>
                <Progress value={(thisWeekWorkouts / targetWorkouts) * 100} className="h-2" />
              </div>
              
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={workoutData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="workouts" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weight Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockProgressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short' })} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip labelFormatter={(date) => new Date(date).toLocaleDateString()} />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Workouts and Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Workouts</CardTitle>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentWorkouts.map((workout) => (
                <div key={workout.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      workout.completed ? 'bg-green-100 text-green-600' : 'bg-muted text-muted-foreground'
                    }`}>
                      {workout.completed ? <CheckCircle className="h-5 w-5" /> : <PlayCircle className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-medium">{workout.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {workout.duration}min • {workout.calories} cal
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={workout.completed ? 'default' : 'secondary'}>
                      {workout.completed ? 'Completed' : 'Scheduled'}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(workout.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {achievements.slice(0, 6).map((achievement, index) => (
                <div 
                  key={index} 
                  className={`p-3 border rounded-lg text-center transition-all ${
                    achievement.earned 
                      ? 'bg-primary/5 border-primary/20 text-primary' 
                      : 'bg-muted/50 text-muted-foreground'
                  }`}
                >
                  <div className="text-2xl mb-2">{achievement.icon}</div>
                  <h4 className="font-medium text-sm">{achievement.title}</h4>
                  <p className="text-xs opacity-70">{achievement.description}</p>
                  {achievement.earned && (
                    <Badge variant="secondary" className="mt-2 text-xs">
                      Earned
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Membership Status */}
      <Card>
        <CardHeader>
          <CardTitle>Membership Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-medium">Current Plan</h4>
              <div className="flex items-center space-x-2">
                <Badge variant="default" className="capitalize">
                  {user.membershipPlan}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Active until {new Date(user.membershipEndDate!).toLocaleDateString()}
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium">Days Remaining</h4>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold">{membershipDaysLeft}</span>
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium">Auto-Renewal</h4>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">Enabled</Badge>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}