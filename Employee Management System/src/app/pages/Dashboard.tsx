import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Clock, CheckCircle2, AlertCircle, Timer } from 'lucide-react';
import { mockTasks, mockAttendance, mockProjects } from '../lib/mockData';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

export function Dashboard() {
  const todayAttendance = mockAttendance.find(a => a.date === '2026-03-31');
  const assignedTasks = mockTasks.filter(t => t.status === 'assigned').length;
  const inProgressTasks = mockTasks.filter(t => t.status === 'in-progress').length;
  const completedTasks = mockTasks.filter(t => t.status === 'completed' || t.status === 'done').length;
  const activeProjects = mockProjects.filter(p => p.status === 'active').length;

  const recentTasks = mockTasks
    .filter(t => t.status === 'in-progress' || t.status === 'assigned')
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-600 mt-1">Welcome back! Here's your overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-[#f08705]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Today's Status
            </CardTitle>
            <Clock className="size-5 text-[#f08705]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">
              {todayAttendance?.status === 'punched-in' ? 'Punched In' : 'Not Punched In'}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {todayAttendance?.punchInTime || 'N/A'} • {todayAttendance?.workLocation || 'N/A'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#143a62]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Active Projects
            </CardTitle>
            <Timer className="size-5 text-[#143a62]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">{activeProjects}</div>
            <p className="text-xs text-slate-500 mt-1">Projects in progress</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-[#f08705]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Pending Tasks
            </CardTitle>
            <AlertCircle className="size-5 text-[#f08705]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">
              {assignedTasks + inProgressTasks}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {assignedTasks} assigned • {inProgressTasks} in progress
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-600">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Completed Tasks
            </CardTitle>
            <CheckCircle2 className="size-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">{completedTasks}</div>
            <p className="text-xs text-slate-500 mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-[#143a62] font-semibold">{task.taskKey}</span>
                      <Badge
                        variant={task.priority === 'urgent' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <h4 className="font-medium text-slate-800 truncate">{task.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{task.project}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                      <Badge variant="outline" className="text-xs">
                        {task.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Projects Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockProjects.filter(p => p.status === 'active').map((project) => {
                const projectTasks = mockTasks.filter(t => t.project === project.name);
                const completedCount = projectTasks.filter(t => t.status === 'done').length;
                const progress = projectTasks.length > 0 
                  ? (completedCount / projectTasks.length) * 100 
                  : 0;

                return (
                  <div key={project.id} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-slate-800">{project.name}</h4>
                        <p className="text-sm text-slate-600">{project.description}</p>
                      </div>
                      <Badge variant="secondary">{project.id}</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>Progress</span>
                        <span>{completedCount}/{projectTasks.length} tasks</span>
                      </div>
                      <Progress value={progress} className="h-2 [&>div]:bg-[#f08705]" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>Lead: {project.lead}</span>
                      <span>•</span>
                      <span>{project.members.length} members</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle>This Week's Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-[#143a62]/10 to-[#143a62]/5 rounded-lg border border-[#143a62]/20">
              <div className="text-3xl font-bold text-[#143a62]">5</div>
              <div className="text-sm text-slate-600 mt-1">Days Present</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
              <div className="text-3xl font-bold text-green-600">42.5</div>
              <div className="text-sm text-slate-600 mt-1">Hours Worked</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-[#f08705]/10 to-[#f08705]/5 rounded-lg border border-[#f08705]/20">
              <div className="text-3xl font-bold text-[#f08705]">8</div>
              <div className="text-sm text-slate-600 mt-1">Tasks Completed</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
              <div className="text-3xl font-bold text-purple-600">3</div>
              <div className="text-sm text-slate-600 mt-1">Reports Submitted</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}