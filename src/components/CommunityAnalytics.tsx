import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, BarChart3, PieChart, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";
import { Issue, IssueCategory } from "./IssueCard";

interface CommunityAnalyticsProps {
  onBack: () => void;
  issues: Issue[];
}

export function CommunityAnalytics({ onBack, issues }: CommunityAnalyticsProps) {
  const { t } = useLanguage();

  // Calculate analytics
  const totalIssues = issues.length;
  const pendingIssues = issues.filter(issue => issue.status === "not-started").length;
  const inProgressIssues = issues.filter(issue => issue.status === "in-process").length;
  const resolvedIssues = issues.filter(issue => issue.status === "resolved").length;

  // Calculate issues by category
  const issuesByCategory: Record<IssueCategory, number> = {
    pothole: 0,
    streetLight: 0,
    parks: 0,
    waterDrainage: 0,
    garbageLitter: 0,
    traffic: 0,
    vandalism: 0,
    noise: 0,
    publicTransport: 0,
    other: 0
  };

  issues.forEach(issue => {
    issuesByCategory[issue.category]++;
  });

  const getCategoryName = (category: IssueCategory) => {
    const names = {
      pothole: t.pothole,
      streetLight: t.streetLight,
      parks: t.parks,
      waterDrainage: t.waterDrainage,
      garbageLitter: t.garbageLitter,
      traffic: t.traffic,
      vandalism: t.vandalism,
      noise: t.noise,
      publicTransport: t.publicTransport,
      other: t.other
    };
    return names[category];
  };

  const topCategories = Object.entries(issuesByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .filter(([, count]) => count > 0);

  const resolutionRate = totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-semibold">{t.communityAnalytics}</h1>
            <p className="text-primary-foreground/80 text-sm">
              Community problem insights and statistics
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20 space-y-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                {t.totalIssues}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalIssues}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                {t.resolutionRate}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{resolutionRate}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              {t.issueStatusDistribution}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm">{t.pendingIssues}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{pendingIssues}</span>
                <Badge variant="destructive" className="text-xs">
                  {totalIssues > 0 ? Math.round((pendingIssues / totalIssues) * 100) : 0}%
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm">{t.inProgressIssues}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{inProgressIssues}</span>
                <Badge variant="secondary" className="text-xs">
                  {totalIssues > 0 ? Math.round((inProgressIssues / totalIssues) * 100) : 0}%
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm">{t.resolvedIssues}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{resolvedIssues}</span>
                <Badge variant="default" className="text-xs">
                  {totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0}%
                </Badge>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="mt-4">
              <div className="flex w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="bg-red-500" 
                  style={{ width: `${totalIssues > 0 ? (pendingIssues / totalIssues) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-yellow-500" 
                  style={{ width: `${totalIssues > 0 ? (inProgressIssues / totalIssues) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-green-500" 
                  style={{ width: `${totalIssues > 0 ? (resolvedIssues / totalIssues) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Issues by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              {t.issuesByCategory}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topCategories.length > 0 ? (
              topCategories.map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm">{getCategoryName(category as IssueCategory)}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full" 
                        style={{ width: `${(count / totalIssues) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-semibold text-sm w-8 text-right">{count}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm text-center py-4">
                No issues reported yet
              </p>
            )}
          </CardContent>
        </Card>

        {/* Community Impact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              {t.communityImpact}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <div className="text-lg font-bold text-green-600">{resolvedIssues}</div>
                <div className="text-xs text-muted-foreground">Issues Resolved</div>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <div className="text-lg font-bold text-blue-600">
                  {issues.reduce((sum, issue) => sum + issue.votes, 0)}
                </div>
                <div className="text-xs text-muted-foreground">Community Votes</div>
              </div>
            </div>

            <div className="p-3 bg-primary/5 rounded-lg">
              <div className="text-sm font-medium mb-1">Resolution Rate Trend</div>
              <div className="text-xs text-muted-foreground">
                {resolutionRate >= 70 ? "🟢 Excellent community response" :
                 resolutionRate >= 50 ? "🟡 Good progress on issues" :
                 "🔴 Needs attention"}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}