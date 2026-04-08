import { useLanguage } from '../contexts/LanguageContext';
import { mockProjects } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Check, X, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

export function AdminDashboard() {
  const { language, t } = useLanguage();

  const pendingProjects = mockProjects.filter(p => p.status === 'pending');
  const totalVotes = mockProjects.reduce((sum, p) => sum + p.votes, 0);
  const totalFunds = mockProjects.reduce((sum, p) => sum + p.fundingCurrent, 0);

  // Chart data for analytics
  const chartData = [
    { name: t('category.green'), projects: mockProjects.filter(p => p.category === 'green').length },
    { name: t('category.infrastructure'), projects: mockProjects.filter(p => p.category === 'infrastructure').length },
    { name: t('category.cleaning'), projects: mockProjects.filter(p => p.category === 'cleaning').length },
    { name: t('category.community'), projects: mockProjects.filter(p => p.category === 'community').length }
  ];

  const handleApprove = (projectId: string) => {
    toast.success(`Project ${projectId} approved!`);
  };

  const handleReject = (projectId: string) => {
    toast.error(`Project ${projectId} rejected.`);
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          {t('admin.title')}
        </h1>

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div>
                  <p className="text-gray-600 mb-1">{t('admin.totalVotes')}</p>
                  <p className="text-3xl font-bold text-gray-800">{totalVotes.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-[#2E7D32]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div>
                  <p className="text-gray-600 mb-1">{t('admin.totalFunds')}</p>
                  <p className="text-3xl font-bold text-gray-800">${totalFunds.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-[#2E7D32]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div>
                  <p className="text-gray-600 mb-1">{t('admin.totalVolunteers')}</p>
                  <p className="text-3xl font-bold text-gray-800">234</p>
                </div>
                <TrendingUp className="w-12 h-12 text-[#2E7D32]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Chart */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              {t('admin.analytics')}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="projects" fill="#2E7D32" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pending Projects Table */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              {t('admin.pending')}
            </h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('submit.projectTitle')}</TableHead>
                    <TableHead>{t('submit.category')}</TableHead>
                    <TableHead>{t('submit.location')}</TableHead>
                    <TableHead>{t('project.votes')}</TableHead>
                    <TableHead>{t('list.status')}</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingProjects.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-gray-500 py-8">
                        No pending projects
                      </TableCell>
                    </TableRow>
                  ) : (
                    pendingProjects.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium">
                          {project.title[language]}
                        </TableCell>
                        <TableCell>
                          {t(`category.${project.category}`)}
                        </TableCell>
                        <TableCell>
                          {project.location[language]}
                        </TableCell>
                        <TableCell>{project.votes}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[project.status]}>
                            {t(`list.${project.status}`)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className={`flex gap-2 justify-end ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                            <Button
                              size="sm"
                              onClick={() => handleApprove(project.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Check className="w-4 h-4 mr-1" />
                              {t('admin.approve')}
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(project.id)}
                            >
                              <X className="w-4 h-4 mr-1" />
                              {t('admin.reject')}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
