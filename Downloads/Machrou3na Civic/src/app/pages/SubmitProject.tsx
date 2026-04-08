import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent } from '../components/ui/card';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';

export function SubmitProject() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titleFr: '',
    titleAr: '',
    descriptionFr: '',
    descriptionAr: '',
    locationFr: '',
    locationAr: '',
    category: '',
    type: '',
    estimatedCost: '',
    beneficiaries: '',
    urgency: '',
    terms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      toast.error(language === 'fr' ? 'Veuillez accepter les conditions' : 'يرجى قبول الشروط');
      return;
    }
    toast.success(t('submit.success'));
    setTimeout(() => {
      navigate('/projects');
    }, 1500);
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            {t('submit.title')}
          </h1>

          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Title in French */}
                <div>
                  <Label htmlFor="titleFr" className="text-base">
                    {t('submit.projectTitle')} (Français)
                  </Label>
                  <Input
                    id="titleFr"
                    value={formData.titleFr}
                    onChange={(e) => handleChange('titleFr', e.target.value)}
                    placeholder="Titre du projet en français"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Title in Arabic */}
                <div>
                  <Label htmlFor="titleAr" className="text-base">
                    {t('submit.projectTitle')} (العربية)
                  </Label>
                  <Input
                    id="titleAr"
                    value={formData.titleAr}
                    onChange={(e) => handleChange('titleAr', e.target.value)}
                    placeholder="عنوان المشروع بالعربية"
                    required
                    className="mt-2"
                    dir="rtl"
                  />
                </div>

                {/* Description in French */}
                <div>
                  <Label htmlFor="descriptionFr" className="text-base">
                    {t('submit.description')} (Français)
                  </Label>
                  <Textarea
                    id="descriptionFr"
                    value={formData.descriptionFr}
                    onChange={(e) => handleChange('descriptionFr', e.target.value)}
                    placeholder="Décrivez votre projet en français"
                    required
                    className="mt-2 min-h-32"
                  />
                </div>

                {/* Description in Arabic */}
                <div>
                  <Label htmlFor="descriptionAr" className="text-base">
                    {t('submit.description')} (العربية)
                  </Label>
                  <Textarea
                    id="descriptionAr"
                    value={formData.descriptionAr}
                    onChange={(e) => handleChange('descriptionAr', e.target.value)}
                    placeholder="صف مشروعك بالعربية"
                    required
                    className="mt-2 min-h-32"
                    dir="rtl"
                  />
                </div>

                {/* Location in French */}
                <div>
                  <Label htmlFor="locationFr" className="text-base">
                    {t('submit.location')} (Français)
                  </Label>
                  <Input
                    id="locationFr"
                    value={formData.locationFr}
                    onChange={(e) => handleChange('locationFr', e.target.value)}
                    placeholder="Emplacement en français"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Location in Arabic */}
                <div>
                  <Label htmlFor="locationAr" className="text-base">
                    {t('submit.location')} (العربية)
                  </Label>
                  <Input
                    id="locationAr"
                    value={formData.locationAr}
                    onChange={(e) => handleChange('locationAr', e.target.value)}
                    placeholder="الموقع بالعربية"
                    required
                    className="mt-2"
                    dir="rtl"
                  />
                </div>

                {/* Category */}
                <div>
                  <Label htmlFor="category" className="text-base">
                    {t('submit.category')}
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => handleChange('category', value)} required>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder={t('submit.category')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="green">{t('category.green')}</SelectItem>
                      <SelectItem value="infrastructure">{t('category.infrastructure')}</SelectItem>
                      <SelectItem value="cleaning">{t('category.cleaning')}</SelectItem>
                      <SelectItem value="community">{t('category.community')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Type */}
                <div>
                  <Label htmlFor="type" className="text-base">
                    {t('submit.type')}
                  </Label>
                  <Select value={formData.type} onValueChange={(value) => handleChange('type', value)} required>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder={t('submit.type')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="micro">{t('type.micro')}</SelectItem>
                      <SelectItem value="meso">{t('type.meso')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Estimated Cost */}
                <div>
                  <Label htmlFor="estimatedCost" className="text-base">
                    {t('submit.cost')} (USD)
                  </Label>
                  <Input
                    id="estimatedCost"
                    type="number"
                    value={formData.estimatedCost}
                    onChange={(e) => handleChange('estimatedCost', e.target.value)}
                    placeholder="15000"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Beneficiaries */}
                <div>
                  <Label htmlFor="beneficiaries" className="text-base">
                    {t('submit.beneficiaries')}
                  </Label>
                  <Input
                    id="beneficiaries"
                    value={formData.beneficiaries}
                    onChange={(e) => handleChange('beneficiaries', e.target.value)}
                    placeholder="Nombre de bénéficiaires"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Urgency */}
                <div>
                  <Label htmlFor="urgency" className="text-base">
                    {t('submit.urgency')}
                  </Label>
                  <Select value={formData.urgency} onValueChange={(value) => handleChange('urgency', value)} required>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder={t('submit.urgency')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">{t('submit.urgency.low')}</SelectItem>
                      <SelectItem value="medium">{t('submit.urgency.medium')}</SelectItem>
                      <SelectItem value="high">{t('submit.urgency.high')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Image Upload */}
                <div>
                  <Label className="text-base">
                    {t('submit.image')}
                  </Label>
                  <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2E7D32] transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                    <p className="text-gray-600">{t('submit.image')}</p>
                    <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-center">
                  <Input
                    id="terms"
                    type="checkbox"
                    checked={formData.terms}
                    onChange={(e) => handleChange('terms', e.target.checked)}
                    className="mr-2"
                  />
                  <Label htmlFor="terms" className="text-sm">
                    {t('submit.terms')}
                  </Label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-lg"
                >
                  {t('submit.button')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}