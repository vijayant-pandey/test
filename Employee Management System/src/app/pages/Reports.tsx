import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockScrumReports, mockDSRReports } from '../lib/mockData';
import { FileText, Calendar, Clock, Briefcase } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export function Reports() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Reports</h1>
        <p className="text-slate-600 mt-1">View your submitted scrum and DSR reports</p>
      </div>

      {/* Info Banner */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="py-4">
          <p className="text-sm text-blue-800">
            ℹ️ All submitted reports are read-only. You cannot edit reports after submission.
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="scrum" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="scrum">
            Scrum Reports ({mockScrumReports.length})
          </TabsTrigger>
          <TabsTrigger value="dsr">
            DSR Reports ({mockDSRReports.length})
          </TabsTrigger>
        </TabsList>

        {/* Scrum Reports */}
        <TabsContent value="scrum" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scrum Reports</CardTitle>
              <CardDescription>Daily scrum reports submitted after punch in</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockScrumReports.map((report) => (
                  <Card key={report.id} className="bg-slate-50 border-slate-200">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="size-12 flex items-center justify-center bg-[#143a62]/10 rounded-lg">
                              <FileText className="size-6 text-[#143a62]" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-800">
                                {new Date(report.date).toLocaleDateString('en-US', {
                                  weekday: 'long',
                                  month: 'long',
                                  day: 'numeric',
                                  year: 'numeric',
                                })}
                              </h4>
                              <div className="flex items-center gap-2 mt-1">
                                <Clock className="size-4 text-slate-500" />
                                <span className="text-sm text-slate-600">
                                  Punch In: {report.punchInTime}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge variant="secondary">Submitted</Badge>
                        </div>

                        <Separator />

                        {/* Tasks */}
                        <div>
                          <h5 className="text-sm font-semibold text-slate-700 mb-2">
                            Tasks for Today
                          </h5>
                          <ul className="space-y-1">
                            {report.tasks.map((task, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-[#f08705] mt-1">•</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Blockers */}
                        <div>
                          <h5 className="text-sm font-semibold text-slate-700 mb-2">Blockers</h5>
                          <p className="text-sm text-slate-700">{report.blockers}</p>
                        </div>

                        {/* Plan */}
                        <div>
                          <h5 className="text-sm font-semibold text-slate-700 mb-2">
                            Plan for Today
                          </h5>
                          <p className="text-sm text-slate-700">{report.planForToday}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {mockScrumReports.length === 0 && (
                  <div className="py-12 text-center">
                    <div className="inline-flex items-center justify-center size-16 bg-slate-100 rounded-full mb-4">
                      <FileText className="size-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      No Scrum Reports
                    </h3>
                    <p className="text-slate-600">
                      You haven't submitted any scrum reports yet.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DSR Reports */}
        <TabsContent value="dsr" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Status Reports (DSR)</CardTitle>
              <CardDescription>Daily status reports submitted after punch out</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDSRReports.map((report) => (
                  <Card key={report.id} className="bg-slate-50 border-slate-200">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="size-12 flex items-center justify-center bg-green-100 rounded-lg">
                              <Briefcase className="size-6 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-800">
                                {new Date(report.date).toLocaleDateString('en-US', {
                                  weekday: 'long',
                                  month: 'long',
                                  day: 'numeric',
                                  year: 'numeric',
                                })}
                              </h4>
                              <div className="flex items-center gap-4 mt-1">
                                <div className="flex items-center gap-2">
                                  <Briefcase className="size-4 text-slate-500" />
                                  <span className="text-sm text-slate-600">
                                    Project: {report.project}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="size-4 text-slate-500" />
                                  <span className="text-sm text-slate-600">
                                    {report.hoursWorked} hours
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Badge variant="secondary">Submitted</Badge>
                        </div>

                        <Separator />

                        {/* Tasks Completed */}
                        <div>
                          <h5 className="text-sm font-semibold text-slate-700 mb-2">
                            Tasks Completed
                          </h5>
                          <ul className="space-y-1">
                            {report.tasksCompleted.map((task, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="text-green-600 mt-1">✓</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Notes */}
                        <div>
                          <h5 className="text-sm font-semibold text-slate-700 mb-2">Notes</h5>
                          <p className="text-sm text-slate-700">{report.notes}</p>
                        </div>

                        {/* Summary */}
                        <div className="flex items-center gap-4 pt-2">
                          <div className="px-4 py-2 bg-white rounded-lg">
                            <div className="text-xs text-slate-600">Hours Worked</div>
                            <div className="text-lg font-semibold text-slate-800">
                              {report.hoursWorked}h
                            </div>
                          </div>
                          <div className="px-4 py-2 bg-white rounded-lg">
                            <div className="text-xs text-slate-600">Tasks</div>
                            <div className="text-lg font-semibold text-slate-800">
                              {report.tasksCompleted.length}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {mockDSRReports.length === 0 && (
                  <div className="py-12 text-center">
                    <div className="inline-flex items-center justify-center size-16 bg-slate-100 rounded-full mb-4">
                      <Briefcase className="size-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">No DSR Reports</h3>
                    <p className="text-slate-600">
                      You haven't submitted any daily status reports yet.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Total Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {mockScrumReports.length + mockDSRReports.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Scrum Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{mockScrumReports.length}</div>
            <p className="text-xs text-slate-500 mt-1">Daily standups</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">DSR Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{mockDSRReports.length}</div>
            <p className="text-xs text-slate-500 mt-1">End of day</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
