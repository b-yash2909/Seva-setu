import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { ArrowLeft, Bell, MessageSquare, CheckCircle, AlertTriangle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "sonner@2.0.3";

interface NotificationSettingsProps {
  onBack: () => void;
}

interface NotificationPreferences {
  statusUpdates: boolean;
  newIssuesNearby: boolean;
  communityActivity: boolean;
  resolutionAlerts: boolean;
  adminMessages: boolean;
  weeklyDigest: boolean;
}

export function NotificationSettings({ onBack }: NotificationSettingsProps) {
  const { t } = useLanguage();
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    statusUpdates: true,
    newIssuesNearby: true,
    communityActivity: false,
    resolutionAlerts: true,
    adminMessages: true,
    weeklyDigest: false
  });

  const handlePreferenceChange = (key: keyof NotificationPreferences, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    toast.success("Notification preferences updated!");
  };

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
            <h1 className="text-xl font-semibold">{t.notificationSettings}</h1>
            <p className="text-primary-foreground/80 text-sm">
              Choose what notifications you'd like to receive
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20 space-y-6">
        {/* Issue Updates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Issue Updates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="status-updates">Status Updates</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified when issues you've voted on change status
                </p>
              </div>
              <Switch
                id="status-updates"
                checked={preferences.statusUpdates}
                onCheckedChange={(value) => handlePreferenceChange('statusUpdates', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="resolution-alerts">Resolution Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Be notified when issues are resolved
                </p>
              </div>
              <Switch
                id="resolution-alerts"
                checked={preferences.resolutionAlerts}
                onCheckedChange={(value) => handlePreferenceChange('resolutionAlerts', value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Community Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Community Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="nearby-issues">New Issues Nearby</Label>
                <p className="text-sm text-muted-foreground">
                  Get alerted about new issues in your area (within 100m)
                </p>
              </div>
              <Switch
                id="nearby-issues"
                checked={preferences.newIssuesNearby}
                onCheckedChange={(value) => handlePreferenceChange('newIssuesNearby', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="community-activity">Community Activity</Label>
                <p className="text-sm text-muted-foreground">
                  Updates on trending issues and high community engagement
                </p>
              </div>
              <Switch
                id="community-activity"
                checked={preferences.communityActivity}
                onCheckedChange={(value) => handlePreferenceChange('communityActivity', value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Administrative */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Administrative
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="admin-messages">Admin Messages</Label>
                <p className="text-sm text-muted-foreground">
                  Important updates from city administrators
                </p>
              </div>
              <Switch
                id="admin-messages"
                checked={preferences.adminMessages}
                onCheckedChange={(value) => handlePreferenceChange('adminMessages', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="weekly-digest">Weekly Digest</Label>
                <p className="text-sm text-muted-foreground">
                  Weekly summary of community issues and resolutions
                </p>
              </div>
              <Switch
                id="weekly-digest"
                checked={preferences.weeklyDigest}
                onCheckedChange={(value) => handlePreferenceChange('weeklyDigest', value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-start gap-3">
                <Bell className="h-4 w-4 mt-1 text-primary" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Pothole on Main St. - Status Updated</div>
                  <div className="text-xs text-muted-foreground">
                    The pothole issue you voted on has been marked as "In Progress"
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">2 minutes ago</div>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This is how notifications will appear based on your preferences
            </p>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full">
          Save Notification Preferences
        </Button>
      </div>
    </div>
  );
}