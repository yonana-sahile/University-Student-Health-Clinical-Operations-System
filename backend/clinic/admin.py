from django.contrib import admin
from .models import (
    Student, QueueEntry, InventoryItem, WardBed,
    MedicalCertificate, CampusOutbreakZone,
    BloodDonorRecord, AmbulanceUnit
)


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('studentId', 'fullName', 'department', 'yearOfStudy', 'dormBlock')
    search_fields = ('studentId', 'fullName', 'department')
    list_filter = ('department', 'yearOfStudy', 'bloodGroup')

@admin.register(QueueEntry)
class QueueEntryAdmin(admin.ModelAdmin):
    list_display = ('ticketNumber', 'status', 'priority', 'chiefComplaintSummary', 'arrivedAt')
    list_filter = ('status', 'priority')
    search_fields = ('ticketNumber', 'chiefComplaintSummary')

@admin.register(InventoryItem)
class InventoryItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'stockQuantity', 'unit', 'minimumThreshold', 'expiryDate')
    list_filter = ('category',)
    search_fields = ('name', 'batchNumber')

@admin.register(WardBed)
class WardBedAdmin(admin.ModelAdmin):
    list_display = ('bedNumber', 'status')
    list_filter = ('status',)

@admin.register(MedicalCertificate)
class MedicalCertificateAdmin(admin.ModelAdmin):
    list_display = ('certificateNumber', 'studentName', 'purpose', 'issueDate', 'deanApproved')
    list_filter = ('deanApproved', 'purpose')
    search_fields = ('certificateNumber', 'studentName', 'studentId')

@admin.register(CampusOutbreakZone)
class CampusOutbreakZoneAdmin(admin.ModelAdmin):
    list_display = ('blockName', 'campusArea', 'riskLevel', 'activeCases', 'waterChlorinationStatus')
    list_filter = ('riskLevel', 'waterChlorinationStatus')

@admin.register(BloodDonorRecord)
class BloodDonorRecordAdmin(admin.ModelAdmin):
    list_display = ('fullName', 'bloodGroup', 'department', 'eligible', 'phone')
    list_filter = ('bloodGroup', 'eligible')
    search_fields = ('fullName', 'studentId')

@admin.register(AmbulanceUnit)
class AmbulanceUnitAdmin(admin.ModelAdmin):
    list_display = ('unitName', 'plateNumber', 'status', 'driverName')
    list_filter = ('status',)
