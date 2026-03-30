import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSubmitTowRequest } from '../hooks/useQueries';
import { toast } from 'sonner';

interface TowRequestFormData {
  customerName: string;
  phoneNumber: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleType: string;
  location: string;
  issueDescription: string;
}

export default function RequestTowForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { mutate: submitRequest, isPending } = useSubmitTowRequest();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TowRequestFormData>();

  const onSubmit = (data: TowRequestFormData) => {
    submitRequest(data, {
      onSuccess: (requestId) => {
        setIsSubmitted(true);
        toast.success('Request submitted successfully!', {
          description: `Your request ID is ${requestId}. We'll contact you shortly.`,
        });
        reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      },
      onError: (error) => {
        toast.error('Failed to submit request', {
          description: error.message || 'Please try again or call us directly.',
        });
      },
    });
  };

  return (
    <section id="request-tow" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Request a Tow</h2>
          <p className="text-lg text-muted-foreground">
            Fill out the form below and we'll get back to you as soon as possible
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Tow Request Form</CardTitle>
              <CardDescription>
                Provide your details and we'll dispatch a recovery van to your location
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-foreground mb-2">Request Submitted!</h3>
                  <p className="text-muted-foreground">
                    We've received your request and will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="customerName">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="customerName"
                        placeholder="Enter your name"
                        {...register('customerName', { required: 'Name is required' })}
                      />
                      {errors.customerName && (
                        <p className="text-sm text-destructive">{errors.customerName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phoneNumber"
                        type="tel"
                        placeholder="Enter your phone number"
                        {...register('phoneNumber', {
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: 'Please enter a valid 10-digit phone number',
                          },
                        })}
                      />
                      {errors.phoneNumber && (
                        <p className="text-sm text-destructive">{errors.phoneNumber.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="vehicleMake">
                        Vehicle Make <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="vehicleMake"
                        placeholder="e.g., Toyota"
                        {...register('vehicleMake', { required: 'Vehicle make is required' })}
                      />
                      {errors.vehicleMake && (
                        <p className="text-sm text-destructive">{errors.vehicleMake.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehicleModel">
                        Vehicle Model <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="vehicleModel"
                        placeholder="e.g., Camry"
                        {...register('vehicleModel', { required: 'Vehicle model is required' })}
                      />
                      {errors.vehicleModel && (
                        <p className="text-sm text-destructive">{errors.vehicleModel.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehicleType">
                        Vehicle Type <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="vehicleType"
                        placeholder="e.g., Sedan, SUV"
                        {...register('vehicleType', { required: 'Vehicle type is required' })}
                      />
                      {errors.vehicleType && (
                        <p className="text-sm text-destructive">{errors.vehicleType.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">
                      Current Location <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="location"
                      placeholder="Enter your current location or address"
                      {...register('location', { required: 'Location is required' })}
                    />
                    {errors.location && (
                      <p className="text-sm text-destructive">{errors.location.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="issueDescription">
                      Issue Description <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="issueDescription"
                      placeholder="Describe the issue with your vehicle"
                      rows={4}
                      {...register('issueDescription', {
                        required: 'Please describe the issue',
                      })}
                    />
                    {errors.issueDescription && (
                      <p className="text-sm text-destructive">{errors.issueDescription.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Request'
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
