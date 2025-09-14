import { useState } from "react";
import { IssueCard, Issue } from "./IssueCard";
import { MyIssueCard } from "./MyIssueCard";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Bell, ThumbsUp, FileText, CheckCircle, Clock, AlertCircle, RotateCcw, Copy } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { User } from "./LoginPage";

interface MyParticipationProps {
  onVote: (issueId: string) => void;
  issues: Issue[];
  currentUser: User | null;
  onReopenIssue?: (originalIssue: Issue) => void;
}

export function MyParticipation({ onVote, issues, currentUser, onReopenIssue }: MyParticipationProps) {
  const { t } = useLanguage();
  
  // Filter issues that user has voted on
  const votedIssues = issues.filter(issue => issue.hasVoted);
  
  // Filter issues reported by current user
  const reportedIssues = issues.filter(issue => issue.reporterId === currentUser?.id);
  
  const reportedByStatus = {
    "not-started": reportedIssues.filter(issue => issue.status === "not-started"),
    "in-process": reportedIssues.filter(issue => issue.status === "in-process"), 
    "resolved": reportedIssues.filter(issue => issue.status === "resolved")
  };

  const votedByStatus = {
    "not-started": votedIssues.filter(issue => issue.status === "not-started"),
    "in-process": votedIssues.filter(issue => issue.status === "in-process"),
    "resolved": votedIssues.filter(issue => issue.status === "resolved")
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <h1 className="text-2xl font-bold">My Participation</h1>
        <p className="text-primary-foreground/80">Track your civic engagement</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20">
        <Tabs defaultValue="reported" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="reported" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              My Issues
            </TabsTrigger>
            <TabsTrigger value="voted" className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4" />
              Voted Issues
            </TabsTrigger>
          </TabsList>

          {/* My Issues Tab */}
          <TabsContent value="reported" className="space-y-6 mt-6">
            {/* My Issues Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Issues Reported</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{reportedIssues.length}</div>
                  <div className="text-sm text-muted-foreground">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-500">{reportedByStatus["in-process"].length}</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">{reportedByStatus.resolved.length}</div>
                  <div className="text-sm text-muted-foreground">Resolved</div>
                </div>
              </CardContent>
            </Card>

            {/* Issues by Status */}
            {Object.entries(reportedByStatus).map(([status, statusIssues]) => {
              if (statusIssues.length === 0) return null;
              
              const statusConfig = {
                "not-started": { 
                  label: "🔴 Pending", 
                  icon: AlertCircle,
                  color: "text-red-500"
                },
                "in-process": { 
                  label: "🟡 In Progress", 
                  icon: Clock,
                  color: "text-yellow-500"
                },
                "resolved": { 
                  label: "🟢 Resolved", 
                  icon: CheckCircle,
                  color: "text-green-500"
                }
              };

              const config = statusConfig[status as keyof typeof statusConfig];

              return (
                <section key={status}>
                  <div className="flex items-center gap-2 mb-4">
                    <config.icon className={`h-5 w-5 ${config.color}`} />
                    <h2 className="text-xl font-semibold">{config.label}</h2>
                    <Badge variant="secondary">{statusIssues.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {statusIssues.map((issue) => (
                      <MyIssueCard 
                        key={issue.id} 
                        issue={issue} 
                        onVote={onVote}
                        onReopenIssue={onReopenIssue}
                        showReopenOption={status === "resolved"}
                      />
                    ))}
                  </div>
                </section>
              );
            })}

            {reportedIssues.length === 0 && (
              <Card>
                <CardContent className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Issues Reported Yet</h3>
                  <p className="text-muted-foreground">
                    Start reporting issues in your community to track their progress
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Voted Issues Tab */}
          <TabsContent value="voted" className="space-y-6 mt-6">
            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {t.notificationSettings}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  Receive updates when issues you've voted on change status
                </div>
                <Button variant="outline" size="sm" className="mt-2">
                  <Bell className="h-4 w-4 mr-2" />
                  Manage Notifications
                </Button>
              </CardContent>
            </Card>

            {/* Voted Issues Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{votedIssues.length}</div>
                  <div className="text-sm text-muted-foreground">Issues Supported</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">{votedByStatus.resolved.length}</div>
                  <div className="text-sm text-muted-foreground">Resolved</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-500">{votedByStatus["in-process"].length}</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
              </CardContent>
            </Card>

            {/* Voted Issues by Status */}
            {Object.entries(votedByStatus).map(([status, statusIssues]) => {
              if (statusIssues.length === 0) return null;
              
              const statusConfig = {
                "not-started": { 
                  label: "🔴 Pending", 
                  icon: AlertCircle,
                  color: "text-red-500"
                },
                "in-process": { 
                  label: "🟡 In Progress", 
                  icon: Clock,
                  color: "text-yellow-500"
                },
                "resolved": { 
                  label: "🟢 Resolved", 
                  icon: CheckCircle,
                  color: "text-green-500"
                }
              };

              const config = statusConfig[status as keyof typeof statusConfig];

              return (
                <section key={status}>
                  <div className="flex items-center gap-2 mb-4">
                    <config.icon className={`h-5 w-5 ${config.color}`} />
                    <h2 className="text-xl font-semibold">{config.label}</h2>
                    <Badge variant="secondary">{statusIssues.length}</Badge>
                  </div>
                  <div className="space-y-3">
                    {statusIssues.map((issue) => (
                      <IssueCard 
                        key={issue.id} 
                        issue={issue} 
                        onVote={onVote}
                      />
                    ))}
                  </div>
                </section>
              );
            })}

            {votedIssues.length === 0 && (
              <Card>
                <CardContent className="text-center py-8">
                  <ThumbsUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Issues Supported Yet</h3>
                  <p className="text-muted-foreground">
                    Start supporting issues in your community to see them here
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}