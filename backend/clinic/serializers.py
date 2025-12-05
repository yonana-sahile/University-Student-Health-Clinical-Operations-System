from rest_framework import serializers
from .models import *

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'

class QueueEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = QueueEntry
        fields = '__all__'

class InventoryItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InventoryItem
        fields = '__all__'

class WardBedSerializer(serializers.ModelSerializer):
    class Meta:
        model = WardBed
        fields = '__all__'

class MedicalCertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalCertificate
        fields = '__all__'

class CampusOutbreakZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampusOutbreakZone
        fields = '__all__'

class BloodDonorRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodDonorRecord
        fields = '__all__'

class AmbulanceUnitSerializer(serializers.ModelSerializer):
    class Meta:
        model = AmbulanceUnit
        fields = '__all__'

# --- DYNAMIC SERIALIZERS ---

class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = '__all__'

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

class LabTestSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabTest
        fields = '__all__'

class HospitalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hospital
        fields = '__all__'

class DiagnosisPresetSerializer(serializers.ModelSerializer):
    class Meta:
        model = DiagnosisPreset
        fields = '__all__'
