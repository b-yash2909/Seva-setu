import { useState } from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { MapPin, ThumbsUp, Clock, CheckCircle, AlertCircle, RotateCcw, Copy, Info } from "lucide-react";
import { Issue } from "./IssueCard";
import { toast } from "sonner@2.0.3";
import { useLanguage } from "../contexts/LanguageContext";

interface MyIssueCardProps {
  issue: Issue;
  onVote?: (issueId: string) => void;
  onReopenIssue?: (originalIssue: Issue) => void;
  showReopenOption?: boolean;
}

const StatusIcon = ({ status }: { status: Issue["status"] }) => {
  switch (status) {
    case "not-started":
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    case "in-process":
      return <Clock className="h-4 w-4 text-yellow-500" />;
    case "resolved":
      return <CheckCircle className="h-4 w-4 text-green-500" />;
  }
};

const StatusBadge = ({ status }: { status: Issue["status"] }) => {
  const statusConfig = {
    "not-started": { label: "Not Started", variant: "destructive" as const },
    "in-process": { label: "In Process", variant: "secondary" as const },
    "resolved": { label: "Resolved", variant: "default" as const }
  };

  return (
    <Badge variant={statusConfig[status].variant} className="flex items-center gap-1">
      <StatusIcon status={status} />
      {statusConfig[status].label}
    </Badge>
  );
};

export function MyIssueCard({ issue, onVote, onReopenIssue, showReopenOption = false }: MyIssueCardProps) {
  const { t } = useLanguage();
  const [showReopenDialog, setShowReopenDialog] = useState(false);

  const handleVote = () => {
    if (onVote && !issue.hasVoted) {
      onVote(issue.id);
    }
  };

  const handleReopenIssue = () => {
    if (onReopenIssue) {
      onReopenIssue(issue);
      setShowReopenDialog(false);
      toast.success("New complaint created based on this resolved issue!");
    }
  };

  const canReopen = issue.status === "resolved" && showReopenOption && onReopenIssue;

  return (
    <Card className="w-full">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="flex-1">{issue.title}</CardTitle>
          <div className="flex flex-wrap gap-1">
            {issue.isHot && <Badge variant="destructive">Hot</Badge>}
            {issue.isNew && <Badge variant="secondary">New</Badge>}
            {issue.isVerified && <Badge>Verified</Badge>}
            {issue.priority && (
              <Badge variant={issue.priority === "high" ? "destructive" : "outline"}>
                {issue.priority} priority
              </Badge>
            )}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{issue.location}</span>
          </div>
          {issue.filerName && (
            <div className="text-xs text-muted-foreground">
              Reported by: {issue.filerName}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{issue.description}</p>
        
        {issue.image && (
          <div className="w-full bg-muted rounded-md overflow-hidden">
            <img 
              src={issue.image} 
              alt="Issue" 
              className="w-full h-auto object-contain max-h-64"
            />
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <StatusBadge status={issue.status} />
          <span className="text-xs text-muted-foreground">{issue.timestamp}</span>
        </div>

        {/* Reopen Dialog */}
        {showReopenDialog && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-3">
                <p className="text-sm">
                  Create a new complaint similar to this resolved issue? This is useful if the same problem has occurred again at the same location.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleReopenIssue}>
                    <Copy className="h-4 w-4 mr-1" />
                    {t.createSimilarComplaint}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowReopenDialog(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant={issue.hasVoted ? "default" : "outline"}
            size="sm"
            onClick={handleVote}
            disabled={issue.hasVoted}
          >
            <ThumbsUp className="h-4 w-4 mr-1" />
            {issue.votes}
          </Button>
        </div>

        {canReopen && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowReopenDialog(true)}
            className="flex items-center gap-1"
          >
            <RotateCcw className="h-4 w-4" />
            Reopen Similar
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}