import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { mockAttendance } from '../lib/mockData';
import { Clock, MapPin, LogIn, LogOut, Calendar } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function Attendance() {
  const [isPunchedIn, setIsPunchedIn] = useState(true);
  const [workLocation, setWorkLocation] = useState<'office' | 'home'>('office');
  const [scrumReport, setScrumReport] = useState('');
  const [dsrReport, setDsrReport] = useState('');
  const [earlyLeaveReason, setEarlyLeaveReason] = useState('');
  const [showScrumDialog, setShowScrumDialog] = useState(false);
  const [showDSRDialog, setShowDSRDialog] = useState(false);
  const [showSummaryDialog, setShowSummaryDialog] = useState(false);
  const [punchInTime] = useState('09:15 AM');
  const [currentHours] = useState(7.5);

  const handlePunchIn = () => {
    setShowScrumDialog(true);
  };

  const submitScrumReport = () => {
    if (!scrumReport.trim()) {
      toast.error('Please add your scrum report');
      return;
    }
    toast.success('Punched in successfully!');
    setIsPunchedIn(true);
    setShowScrumDialog(false);
    setScrumReport('');
  };

  const handlePunchOut = () => {
    if (currentHours < 9) {
      // Show DSR dialog with early leave reason
      setShowDSRDialog(true);
    } else {
      setShowDSRDialog(true);
    }
  };

  const submitDSR = () => {
    if (!dsrReport.trim()) {
      toast.error('Please add your DSR report');
      return;
    }
    if (currentHours < 9 && !earlyLeaveReason.trim()) {
      toast.error('Please provide a reason for early leave');
      return;
    }
    setShowDSRDialog(false);
    setShowSummaryDialog(true);
  };

  const confirmPunchOut = () => {
    toast.success('Punched out successfully!');
    setIsPunchedIn(false);
    setShowSummaryDialog(false);
    setDsrReport('');
    setEarlyLeaveReason('');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Attendance</h1>
        <p className="text-slate-600 mt-1">Manage your daily attendance and reports</p>
      </div>

      {/* Current Status */}
      <Card className="border-2 border-[#f08705]/30 bg-gradient-to-br from-[#f08705]/5 to-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Current Status</CardTitle>
              <CardDescription>Tuesday, March 31, 2026</CardDescription>
            </div>
            <Badge
              variant={isPunchedIn ? 'default' : 'secondary'}
              className={`text-lg px-4 py-2 ${isPunchedIn ? 'bg-[#143a62] hover:bg-[#143a62]/90' : ''}`}
            >
              {isPunchedIn ? 'Punched In' : 'Punched Out'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-[#143a62]/10">
              <Clock className="size-8 text-[#143a62]" />
              <div>
                <p className="text-sm text-slate-600">Punch In Time</p>
                <p className="text-lg font-semibold text-slate-800">
                  {isPunchedIn ? punchInTime : '--:--'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-[#f08705]/10">
              <MapPin className="size-8 text-[#f08705]" />
              <div>
                <p className="text-sm text-slate-600">Work Location</p>
                <p className="text-lg font-semibold text-slate-800 capitalize">
                  {isPunchedIn ? workLocation : '--'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-green-200">
              <Calendar className="size-8 text-green-600" />
              <div>
                <p className="text-sm text-slate-600">Hours Today</p>
                <p className="text-lg font-semibold text-slate-800">
                  {isPunchedIn ? `${currentHours} hrs` : '0 hrs'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            {!isPunchedIn ? (
              <Button size="lg" onClick={handlePunchIn} className="flex-1 bg-[#143a62] hover:bg-[#143a62]/90">
                <LogIn className="size-5 mr-2" />
                Punch In
              </Button>
            ) : (
              <Button
                size="lg"
                variant="destructive"
                onClick={handlePunchOut}
                className="flex-1"
              >
                <LogOut className="size-5 mr-2" />
                Punch Out
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Attendance History */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance History</CardTitle>
          <CardDescription>Your recent attendance records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAttendance.slice(1).map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors border border-slate-100"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 flex items-center justify-center bg-[#143a62]/10 rounded-lg">
                    <Clock className="size-6 text-[#143a62]" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {new Date(record.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                    <p className="text-sm text-slate-600 capitalize">
                      {record.workLocation}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-slate-600">Punch In</p>
                    <p className="font-semibold text-slate-800">{record.punchInTime}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-600">Punch Out</p>
                    <p className="font-semibold text-slate-800">{record.punchOutTime || '--'}</p>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <p className="text-sm text-slate-600">Total Hours</p>
                    <p className="font-semibold text-slate-800">
                      {record.totalHours ? `${record.totalHours} hrs` : '--'}
                    </p>
                  </div>
                  <Badge
                    variant={
                      record.totalHours && record.totalHours >= 9
                        ? 'default'
                        : record.earlyLeaveReason
                        ? 'secondary'
                        : 'outline'
                    }
                    className={
                      record.totalHours && record.totalHours >= 9
                        ? 'bg-[#143a62] hover:bg-[#143a62]/90'
                        : ''
                    }
                  >
                    {record.totalHours && record.totalHours >= 9
                      ? 'Complete'
                      : record.earlyLeaveReason
                      ? 'Early Leave'
                      : 'Incomplete'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Punch In Dialog */}
      <Dialog open={showScrumDialog} onOpenChange={setShowScrumDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Punch In - Add Scrum Report</DialogTitle>
            <DialogDescription>
              Select your work location and add your scrum report
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-3">
              <Label>Work Location</Label>
              <RadioGroup value={workLocation} onValueChange={(v) => setWorkLocation(v as 'office' | 'home')}>
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-slate-50">
                  <RadioGroupItem value="office" id="office" />
                  <Label htmlFor="office" className="flex-1 cursor-pointer">
                    Office
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-slate-50">
                  <RadioGroupItem value="home" id="home" />
                  <Label htmlFor="home" className="flex-1 cursor-pointer">
                    Work from Home
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label htmlFor="scrum">Scrum Report *</Label>
              <Textarea
                id="scrum"
                placeholder="Enter your scrum report for today...&#10;&#10;What did you complete yesterday?&#10;What will you work on today?&#10;Any blockers?"
                value={scrumReport}
                onChange={(e) => setScrumReport(e.target.value)}
                rows={8}
              />
              <p className="text-xs text-slate-500">
                You have 10-15 minutes after punching in to submit this report
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowScrumDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={submitScrumReport} className="flex-1">
              Punch In
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Punch Out Dialog */}
      <Dialog open={showDSRDialog} onOpenChange={setShowDSRDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Punch Out - Daily Status Report</DialogTitle>
            <DialogDescription>
              Add your DSR for today's work
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {currentHours < 9 && (
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm font-medium text-orange-800">
                  ⚠️ You have worked {currentHours} hours today (less than 9 hours)
                </p>
              </div>
            )}
            <div className="space-y-3">
              <Label htmlFor="dsr">Daily Status Report *</Label>
              <Textarea
                id="dsr"
                placeholder="Enter your DSR...&#10;&#10;Project: [Project Name]&#10;Tasks completed:&#10;- Task 1&#10;- Task 2&#10;&#10;Notes:"
                value={dsrReport}
                onChange={(e) => setDsrReport(e.target.value)}
                rows={8}
              />
            </div>
            {currentHours < 9 && (
              <div className="space-y-3">
                <Label htmlFor="reason">Reason for Early Leave *</Label>
                <Textarea
                  id="reason"
                  placeholder="Please provide a reason for leaving early..."
                  value={earlyLeaveReason}
                  onChange={(e) => setEarlyLeaveReason(e.target.value)}
                  rows={3}
                />
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowDSRDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={submitDSR} className="flex-1">
              Continue
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Summary Dialog */}
      <Dialog open={showSummaryDialog} onOpenChange={setShowSummaryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Punch Out Summary</DialogTitle>
            <DialogDescription>Review your attendance for today</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Date</p>
                <p className="font-semibold text-slate-800">March 31, 2026</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Punch In</p>
                <p className="font-semibold text-slate-800">{punchInTime}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Punch Out</p>
                <p className="font-semibold text-slate-800">04:45 PM</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Total Hours</p>
                <p className="font-semibold text-slate-800">{currentHours} hrs</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Lunch Break</p>
                <p className="font-semibold text-slate-800">1 hr</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600">Clock Time</p>
                <p className="font-semibold text-slate-800">8.5 hrs</p>
              </div>
            </div>
            {currentHours < 9 && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm font-medium text-orange-800 mb-1">Early Leave Reason:</p>
                <p className="text-sm text-slate-700">{earlyLeaveReason}</p>
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowSummaryDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={confirmPunchOut} variant="destructive" className="flex-1">
              Confirm Punch Out
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}