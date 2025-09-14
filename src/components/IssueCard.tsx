import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, ThumbsUp, Clock, CheckCircle, AlertCircle } from "lucide-react";

export type IssueCategory = "pothole" | "streetLight" | "parks" | "waterDrainage" | "garbageLitter" | "traffic" | "vandalism" | "noise" | "publicTransport" | "other";

export interface Issue {
  id: string;
  title: string;
  description: string;
  location: string;
  votes: number;
  status: "not-started" | "in-process" | "resolved";
  timestamp: string;
  category: IssueCategory;
  isHot?: boolean;
  isNew?: boolean;
  isVerified?: boolean;
  priority?: "low" | "medium" | "high";
  hasVoted?: boolean;
  image?: string;
  filerName?: string;
  reporterId?: string;
  progressReports?: {
    id: string;
    message: string;
    timestamp: string;
    media?: string[];
    author: string;
  }[];
}

interface IssueCardProps {
  issue: Issue;
  isAdmin?: boolean;
  onVote?: (issueId: string) => void;
  onStatusUpdate?: (issueId: string, status: Issue["status"]) => void;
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

export function IssueCard({ issue, isAdmin, onVote, onStatusUpdate }: IssueCardProps) {
  const handleVote = () => {
    if (onVote && !issue.hasVoted) {
      onVote(issue.id);
    }
  };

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

        {isAdmin && onStatusUpdate && (
          <div className="flex gap-1">
            {issue.status === "not-started" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onStatusUpdate(issue.id, "in-process")}
              >
                Start Work
              </Button>
            )}
            {issue.status === "in-process" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onStatusUpdate(issue.id, "resolved")}
              >
                Mark Resolved
              </Button>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}