import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { mockProjects } from '../lib/mockData';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Users, Calendar, User } from 'lucide-react';
import { Separator } from '../components/ui/separator';

export function Projects() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Projects</h1>
        <p className="text-slate-600 mt-1">View all your assigned projects</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-2xl">{project.name}</CardTitle>
                    <Badge
                      variant={
                        project.status === 'active'
                          ? 'default'
                          : project.status === 'on-hold'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </div>
                <Badge variant="outline" className="text-lg px-3 py-1">
                  {project.id}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Project Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-[#143a62]/10 to-[#143a62]/5 rounded-lg border border-[#143a62]/20">
                  <User className="size-5 text-[#143a62] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Project Manager</p>
                    <p className="text-base font-semibold text-slate-800">{project.manager}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-[#f08705]/10 to-[#f08705]/5 rounded-lg border border-[#f08705]/20">
                  <User className="size-5 text-[#f08705] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Project Lead</p>
                    <p className="text-base font-semibold text-slate-800">{project.lead}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg border border-purple-100">
                  <Users className="size-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Team Size</p>
                    <p className="text-base font-semibold text-slate-800">
                      {project.members.length} Members
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Timeline */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-slate-500" />
                  <span className="text-sm text-slate-600">Start Date:</span>
                  <span className="text-sm font-semibold text-slate-800">
                    {new Date(project.startDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                {project.endDate && (
                  <>
                    <span className="text-slate-300">•</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="size-4 text-slate-500" />
                      <span className="text-sm text-slate-600">End Date:</span>
                      <span className="text-sm font-semibold text-slate-800">
                        {new Date(project.endDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <Separator />

              {/* Team Members */}
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Team Members</h4>
                <div className="flex flex-wrap gap-3">
                  {project.members.map((member, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors border border-slate-100"
                    >
                      <Avatar className="size-8">
                        <AvatarFallback className="text-xs bg-[#143a62]/10 text-[#143a62]">
                          {member
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-slate-700">{member}</span>
                      {member === 'You' && (
                        <Badge variant="secondary" className="text-xs bg-[#f08705] text-white hover:bg-[#f08705]/90">
                          You
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Stats */}
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#143a62]/5 via-[#f08705]/5 to-purple-50 rounded-lg border border-slate-200">
                <div className="flex-1 text-center">
                  <div className="text-2xl font-bold text-[#143a62]">
                    {Math.floor(Math.random() * 20) + 5}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Total Tasks</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex-1 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.floor(Math.random() * 10) + 2}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Completed</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex-1 text-center">
                  <div className="text-2xl font-bold text-[#f08705]">
                    {Math.floor(Math.random() * 8) + 1}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">In Progress</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex-1 text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.floor(Math.random() * 5) + 1}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Assigned</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {mockProjects.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="inline-flex items-center justify-center size-16 bg-slate-100 rounded-full mb-4">
              <Users className="size-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No Projects Found</h3>
            <p className="text-slate-600">You are not assigned to any projects yet.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}