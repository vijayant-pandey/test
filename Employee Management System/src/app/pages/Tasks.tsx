import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockTasks, type Task } from '../lib/mockData';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Calendar, Clock, User, Play, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function Tasks() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAcknowledgeDialog, setShowAcknowledgeDialog] = useState(false);
  const [showDateChangeDialog, setShowDateChangeDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [dateChangeReason, setDateChangeReason] = useState('');
  const [newDueDate, setNewDueDate] = useState('');

  const assignedTasks = mockTasks.filter((t) => t.status === 'assigned');
  const inProgressTasks = mockTasks.filter((t) => t.status === 'in-progress');
  const completedTasks = mockTasks.filter((t) => t.status === 'completed');
  const doneTasks = mockTasks.filter((t) => t.status === 'done');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const handleAcknowledge = (task: Task) => {
    setSelectedTask(task);
    setShowAcknowledgeDialog(true);
  };

  const confirmAcknowledge = () => {
    toast.success('Task acknowledged successfully!');
    setShowAcknowledgeDialog(false);
    setSelectedTask(null);
  };

  const requestDateChange = (task: Task) => {
    setSelectedTask(task);
    setShowDateChangeDialog(true);
  };

  const submitDateChangeRequest = () => {
    if (!dateChangeReason.trim() || !newDueDate) {
      toast.error('Please provide a reason and new due date');
      return;
    }
    toast.success('Due date change request submitted to manager');
    setShowDateChangeDialog(false);
    setSelectedTask(null);
    setDateChangeReason('');
    setNewDueDate('');
  };

  const startTask = (task: Task) => {
    toast.success(`Task "${task.taskKey}" moved to In Progress`);
  };

  const completeTask = (task: Task) => {
    setSelectedTask(task);
    setShowCompleteDialog(true);
  };

  const confirmComplete = () => {
    toast.success('Task marked as completed. Sent to manager for review.');
    setShowCompleteDialog(false);
    setSelectedTask(null);
  };

  const TaskCard = ({ task, showActions }: { task: Task; showActions: 'assigned' | 'in-progress' | 'completed' | 'done' }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-mono font-semibold text-blue-600">{task.taskKey}</span>
                <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-1">{task.title}</h3>
              <p className="text-sm text-slate-600">{task.description}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <User className="size-4 text-slate-500" />
                <span className="text-slate-600">Assigned by:</span>
                <span className="font-medium text-slate-800">{task.assignedBy}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="size-4 text-slate-500" />
                <span className="text-slate-600">Due date:</span>
                <span className="font-medium text-slate-800">
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600">Project:</span>
                <span className="font-medium text-slate-800">{task.project}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="size-4 text-slate-500" />
                <span className="text-slate-600">Created:</span>
                <span className="font-medium text-slate-800">
                  {new Date(task.createdOn).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          {(task.estimatedHours || task.actualHours) && (
            <div className="flex items-center gap-4 pt-2 text-sm">
              {task.estimatedHours && (
                <div className="flex items-center gap-1">
                  <span className="text-slate-600">Est:</span>
                  <span className="font-medium text-slate-800">{task.estimatedHours}h</span>
                </div>
              )}
              {task.actualHours && (
                <div className="flex items-center gap-1">
                  <span className="text-slate-600">Actual:</span>
                  <span className="font-medium text-slate-800">{task.actualHours}h</span>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          {showActions === 'assigned' && (
            <div className="flex gap-2 pt-4">
              <Button size="sm" onClick={() => handleAcknowledge(task)} className="flex-1">
                <CheckCircle2 className="size-4 mr-2" />
                Acknowledge
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => requestDateChange(task)}
                className="flex-1"
              >
                <Calendar className="size-4 mr-2" />
                Request Date Change
              </Button>
            </div>
          )}

          {showActions === 'in-progress' && (
            <div className="flex gap-2 pt-4">
              <Button size="sm" variant="default" onClick={() => completeTask(task)} className="flex-1">
                <CheckCircle2 className="size-4 mr-2" />
                Mark Complete
              </Button>
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-md text-sm font-medium text-blue-700">
                <Play className="size-4" />
                Tracking Time
              </div>
            </div>
          )}

          {showActions === 'completed' && (
            <div className="flex items-center gap-2 pt-4">
              <AlertCircle className="size-5 text-orange-500" />
              <span className="text-sm text-slate-600">Waiting for manager review</span>
            </div>
          )}

          {showActions === 'done' && (
            <div className="flex items-center gap-2 pt-4">
              <CheckCircle2 className="size-5 text-green-600" />
              <span className="text-sm font-medium text-green-700">Completed and Approved</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Task Management</h1>
        <p className="text-slate-600 mt-1">Manage and track your tasks</p>
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#f08705]">{assignedTasks.length}</div>
              <div className="text-sm text-slate-600 mt-1">Assigned</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#143a62]">{inProgressTasks.length}</div>
              <div className="text-sm text-slate-600 mt-1">In Progress</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">{completedTasks.length}</div>
              <div className="text-sm text-slate-600 mt-1">Completed</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{doneTasks.length}</div>
              <div className="text-sm text-slate-600 mt-1">Done</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks Tabs */}
      <Tabs defaultValue="assigned" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="assigned">
            Assigned ({assignedTasks.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({inProgressTasks.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedTasks.length})
          </TabsTrigger>
          <TabsTrigger value="done">
            Done ({doneTasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assigned" className="space-y-4">
          {assignedTasks.length > 0 ? (
            assignedTasks.map((task) => (
              <TaskCard key={task.id} task={task} showActions="assigned" />
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-600">No assigned tasks</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          {inProgressTasks.length > 0 ? (
            <>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="py-4">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Tip:</strong> Use the Chrome extension to track time on these tasks.
                    Only tasks in "In Progress" status will appear in the extension.
                  </p>
                </CardContent>
              </Card>
              {inProgressTasks.map((task) => (
                <TaskCard key={task.id} task={task} showActions="in-progress" />
              ))}
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-600">No tasks in progress</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedTasks.length > 0 ? (
            completedTasks.map((task) => (
              <TaskCard key={task.id} task={task} showActions="completed" />
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-600">No completed tasks</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="done" className="space-y-4">
          {doneTasks.length > 0 ? (
            doneTasks.map((task) => (
              <TaskCard key={task.id} task={task} showActions="done" />
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-slate-600">No done tasks</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Acknowledge Dialog */}
      <Dialog open={showAcknowledgeDialog} onOpenChange={setShowAcknowledgeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Acknowledge Task</DialogTitle>
            <DialogDescription>
              Confirm that you understand the task requirements and agree to the due date
            </DialogDescription>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4 py-4">
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-blue-600">{selectedTask.taskKey}</span>
                  <Badge className={getPriorityColor(selectedTask.priority)}>
                    {selectedTask.priority}
                  </Badge>
                </div>
                <h4 className="font-semibold text-slate-800">{selectedTask.title}</h4>
                <p className="text-sm text-slate-600">Due: {new Date(selectedTask.dueDate).toLocaleDateString()}</p>
              </div>
              <p className="text-sm text-slate-600">
                By acknowledging, this task will move to "In Progress" and you can start working on it.
              </p>
            </div>
          )}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowAcknowledgeDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={confirmAcknowledge} className="flex-1">
              Acknowledge & Start
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Date Change Request Dialog */}
      <Dialog open={showDateChangeDialog} onOpenChange={setShowDateChangeDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Request Due Date Change</DialogTitle>
            <DialogDescription>
              Request a change to the due date with a valid reason
            </DialogDescription>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-6 py-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">{selectedTask.title}</h4>
                <p className="text-sm text-slate-600">
                  Current due date: {new Date(selectedTask.dueDate).toLocaleDateString()}
                </p>
              </div>
              <div className="space-y-3">
                <Label htmlFor="newDate">New Proposed Due Date *</Label>
                <input
                  id="newDate"
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="reason">Reason for Change *</Label>
                <Textarea
                  id="reason"
                  placeholder="Explain why you need more time..."
                  value={dateChangeReason}
                  onChange={(e) => setDateChangeReason(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          )}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowDateChangeDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={submitDateChangeRequest} className="flex-1">
              Submit Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Complete Task Dialog */}
      <Dialog open={showCompleteDialog} onOpenChange={setShowCompleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark Task as Complete</DialogTitle>
            <DialogDescription>
              This task will be sent to your manager for review
            </DialogDescription>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4 py-4">
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-blue-600">{selectedTask.taskKey}</span>
                </div>
                <h4 className="font-semibold text-slate-800">{selectedTask.title}</h4>
                {selectedTask.actualHours && (
                  <p className="text-sm text-slate-600">Time tracked: {selectedTask.actualHours} hours</p>
                )}
              </div>
              <p className="text-sm text-slate-600">
                Your manager will review the task and move it to "Done" once approved.
              </p>
            </div>
          )}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowCompleteDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={confirmComplete} className="flex-1">
              Mark Complete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}