from django.urls import path
from . import views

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
    path('ai/clinical-analysis/', views.clinical_analysis),
    path('ai/outbreak-analysis/', views.outbreak_analysis),
]
