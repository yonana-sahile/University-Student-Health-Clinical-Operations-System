from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path('data/', views.get_all_data),
    path('seed/', views.seed_data),
    path('students/', views.add_student),
    path('queue/', views.add_to_queue),
    path('queue/<str:pk>/', views.update_queue),
    path('certificates/', views.add_certificate),
    path('certificates/<str:pk>/', views.update_certificate),
    path('beds/<int:pk>/', views.update_bed),
    path('inventory/<str:pk>/', views.update_inventory),
    path('dorms/<str:pk>/', views.update_dorm),
    path('ambulances/<str:pk>/', views.update_ambulance),

    # AI Routes
    path('ai/clinical-analysis/', views.clinical_analysis),
    path('ai/outbreak-analysis/', views.outbreak_analysis),

    # Auth Routes (JWT)
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),

    # DYNAMIC Admin Management Routes
    path('admin/generic/<str:model_name>/', views.add_generic_item),
    path('admin/generic/<str:model_name>/<str:pk>/', views.delete_generic_item),
]
