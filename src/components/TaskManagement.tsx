import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Upload, FileText, Image, Video, ArrowLeft, Clock, User } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Issue } from "./IssueCard";
import { useLanguage } from "../contexts/LanguageContext";

interface TaskManagementProps {
  issues: Issue[];
  onStatusUpdate: (issueId: string, status: Issue["status"]) => void;
}

export function TaskManagement({ issues, onStatusUpdate }: TaskManagementProps) {
  const { t } = useLanguage();
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [progressReport, setProgressReport] = useState("");
  const [newStatus, setNewStatus] = useState<Issue["status"] | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const verifiedIssues = issues.filter(issue => issue.isVerified);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedIssue) {
      toast.error("Please select an issue first.");
      return;
    }

    if (!progressReport.trim() && !newStatus) {
      toast.error("Please provide a progress report or update the status.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update status if changed
    if (newStatus && selectedIssue) {
      onStatusUpdate(selectedIssue.id, newStatus);
    }
    
    toast.success("Progress update submitted successfully!");
    setProgressReport("");
    setNewStatus("");
    setUploadedFiles([]);
    setIsSubmitting(false);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) return <Image className="h-4 w-4" />;
    if (file.type.startsWith("video/")) return <Video className="h-4 w-4" />;
    return <FileText className="h-4 w-4" />;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <h1 className="text-2xl font-bold">Task Management</h1>
        <p className="text-primary-foreground/80">Update progress on verified issues</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20">
        <Tabs defaultValue="select" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="select">Select Issue</TabsTrigger>
            <TabsTrigger value="update" disabled={!selectedIssue}>
              {t.progressReport}
            </TabsTrigger>
          </TabsList>

          {/* Select Issue Tab */}
          <TabsContent value="select" className="space-y-6 mt-6">
            {/* Issue Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Issue</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Choose a verified issue to manage and update its progress
                </p>
              </CardHeader>
              <CardContent>
                <Select
                  value={selectedIssue?.id || ""}
                  onValueChange={(value) => {
                    const issue = verifiedIssues.find(i => i.id === value);
                    setSelectedIssue(issue || null);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an issue to update" />
                  </SelectTrigger>
                  <SelectContent>
                    {verifiedIssues.map((issue) => (
                      <SelectItem key={issue.id} value={issue.id}>
                        <div className="flex items-center gap-2">
                          <span>{issue.title}</span>
                          <Badge variant={issue.status === "not-started" ? "destructive" : 
                                       issue.status === "in-process" ? "secondary" : "default"}>
                            {issue.status.replace("-", " ")}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Selected Issue Details */}
            {selectedIssue && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {selectedIssue.title}
                    <div className="flex items-center gap-2">
                      {selectedIssue.isVerified && <Badge variant="default">{t.verified}</Badge>}
                      <Badge variant={selectedIssue.priority === "high" ? "destructive" : "outline"}>
                        {selectedIssue.priority} priority
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{selectedIssue.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Location:</strong> {selectedIssue.location}</div>
                    <div><strong>Votes:</strong> {selectedIssue.votes}</div>
                    <div><strong>Reporter:</strong> {selectedIssue.filerName}</div>
                    <div><strong>Status:</strong> 
                      <Badge 
                        variant={selectedIssue.status === "not-started" ? "destructive" : 
                               selectedIssue.status === "in-process" ? "secondary" : "default"}
                        className="ml-2"
                      >
                        {selectedIssue.status.replace("-", " ")}
                      </Badge>
                    </div>
                  </div>

                  {selectedIssue.image && (
                    <div>
                      <Label>Issue Photo:</Label>
                      <div className="mt-2 bg-muted rounded-lg overflow-hidden max-w-md">
                        <img 
                          src={selectedIssue.image} 
                          alt="Issue" 
                          className="w-full h-auto object-contain max-h-64"
                        />
                      </div>
                    </div>
                  )}

                  {/* Progress Reports History */}
                  {selectedIssue.progressReports && selectedIssue.progressReports.length > 0 && (
                    <div className="space-y-3">
                      <Label>Progress History:</Label>
                      <div className="space-y-2">
                        {selectedIssue.progressReports.map((report) => (
                          <Card key={report.id} className="p-3">
                            <div className="flex items-start gap-3">
                              <Clock className="h-4 w-4 mt-1 text-muted-foreground" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <User className="h-3 w-3" />
                                  <span className="text-sm font-medium">{report.author}</span>
                                  <span className="text-xs text-muted-foreground">{report.timestamp}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">{report.message}</p>
                                {report.media && report.media.length > 0 && (
                                  <div className="mt-2 flex gap-2">
                                    {report.media.map((mediaUrl, index) => (
                                      <div key={index} className="bg-muted rounded overflow-hidden">
                                        <img 
                                          src={mediaUrl} 
                                          alt="Progress" 
                                          className="w-16 h-auto object-contain max-h-16"
                                        />
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {!selectedIssue && (
              <Card>
                <CardContent className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Select an Issue</h3>
                  <p className="text-muted-foreground">
                    Choose a verified issue from the dropdown to view details and manage progress
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Progress Update Tab */}
          <TabsContent value="update" className="space-y-6 mt-6">
            {selectedIssue && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    {t.progressReport}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Update the status and add progress notes for: <strong>{selectedIssue.title}</strong>
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitUpdate} className="space-y-6">
                    {/* Status Update */}
                    <div className="space-y-2">
                      <Label>Update Status</Label>
                      <Select value={newStatus} onValueChange={(value) => setNewStatus(value as Issue["status"])}>
                        <SelectTrigger>
                          <SelectValue placeholder={`Current: ${selectedIssue.status.replace("-", " ")}`} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="not-started">🔴 Not Started</SelectItem>
                          <SelectItem value="in-process">🟡 In Process</SelectItem>
                          <SelectItem value="resolved">🟢 Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Progress Report */}
                    <div className="space-y-2">
                      <Label htmlFor="progress">{t.progressReport} *</Label>
                      <Textarea
                        id="progress"
                        placeholder="Describe the current progress, actions taken, completion details, or any updates for the community..."
                        rows={6}
                        value={progressReport}
                        onChange={(e) => setProgressReport(e.target.value)}
                        required
                      />
                    </div>

                    {/* File Upload */}
                    <div className="space-y-2">
                      <Label>{t.uploadMedia} (Optional)</Label>
                      <div className="space-y-3">
                        <label className="block">
                          <input
                            type="file"
                            multiple
                            accept="image/*,video/*,.pdf,.doc,.docx"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            asChild
                          >
                            <span>
                              <Upload className="h-4 w-4 mr-2" />
                              {t.uploadMedia}
                            </span>
                          </Button>
                        </label>

                        {/* Uploaded Files */}
                        {uploadedFiles.length > 0 && (
                          <div className="space-y-2">
                            <Label>Uploaded Files:</Label>
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                                <div className="flex items-center gap-2">
                                  {getFileIcon(file)}
                                  <span className="text-sm">{file.name}</span>
                                  <span className="text-xs text-muted-foreground">
                                    ({(file.size / 1024 / 1024).toFixed(1)} MB)
                                  </span>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeFile(index)}
                                >
                                  Remove
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting || !progressReport.trim()}
                    >
                      {isSubmitting ? "Submitting Update..." : "Submit Progress Update"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}