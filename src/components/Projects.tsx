
import { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import portfolioData from '@/data/portfolioData.json';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Key } from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState(portfolioData.projects);
  const [showEditor, setShowEditor] = useState(false);
  const [jsonData, setJsonData] = useState('');

  useEffect(() => {
    setJsonData(JSON.stringify(portfolioData, null, 2));
  }, []);

  const handleJsonSave = () => {
    try {
      const parsed = JSON.parse(jsonData);
      setProjects(parsed.projects);
      setShowEditor(false);
    } catch (error) {
      console.error("Invalid JSON:", error);
      alert("Invalid JSON format. Please check your input.");
    }
  };

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex justify-between items-center">
          <h2 className="section-title">My Projects</h2>

          
          {/* <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={() => setShowEditor(true)}
          >
            <span className="hidden sm:inline">Edit Portfolio</span> Data
          </Button> */}
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
              link={project.link}
              technologies={project.technologies}
              credentials={project.credentials}
            />
          ))}
        </div>

        <Dialog open={showEditor} onOpenChange={setShowEditor}>
          <DialogContent className="max-w-3xl h-[80vh]">
            <DialogHeader>
              <DialogTitle>Edit Portfolio Data</DialogTitle>
            </DialogHeader>
            <Tabs defaultValue="json" className="w-full h-full">
              <TabsList className="grid grid-cols-2">
                <TabsTrigger value="json">JSON Editor</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="json" className="h-[calc(100%-40px)]">
                <div className="flex flex-col h-full">
                  <textarea 
                    value={jsonData}
                    onChange={(e) => setJsonData(e.target.value)}
                    className="flex-1 p-4 font-mono text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-auto"
                  />
                  <div className="flex justify-end mt-4 gap-2">
                    <Button variant="outline" onClick={() => setShowEditor(false)}>Cancel</Button>
                    <Button onClick={handleJsonSave}>Save Changes</Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="preview" className="h-[calc(100%-40px)] overflow-auto">
                <pre className="p-4 bg-gray-50 rounded-md text-sm">
                  {JSON.stringify(JSON.parse(jsonData || '{}'), null, 2)}
                </pre>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
