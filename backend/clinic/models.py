from django.db import models

class Student(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    studentId = models.CharField(max_length=50, unique=True)
    fullName = models.CharField(max_length=100)
    fullNameAmharic = models.CharField(max_length=100, blank=True, null=True)
    gender = models.CharField(max_length=1)
    age = models.IntegerField()
    department = models.CharField(max_length=100)
    yearOfStudy = models.IntegerField()
    dormBlock = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    emergencyContact = models.CharField(max_length=100)
    bloodGroup = models.CharField(max_length=5)
    allergies = models.JSONField(default=list)

class QueueEntry(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    ticketNumber = models.CharField(max_length=20)
    student = models.JSONField()
    vitals = models.JSONField(null=True, blank=True)
    news2 = models.JSONField(null=True, blank=True)
    priority = models.CharField(max_length=20)
    status = models.CharField(max_length=30)
    chiefComplaintSummary = models.TextField()
    arrivedAt = models.CharField(max_length=20)
    doctorRoom = models.CharField(max_length=50, blank=True, null=True)
    consultation = models.JSONField(null=True, blank=True)
    estimatedWaitMinutes = models.IntegerField()

class InventoryItem(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50)
    stockQuantity = models.IntegerField()
    unit = models.CharField(max_length=20)
    minimumThreshold = models.IntegerField()
    batchNumber = models.CharField(max_length=50)
    expiryDate = models.CharField(max_length=20)
    dosageForm = models.CharField(max_length=50)

class WardBed(models.Model):
    bedNumber = models.IntegerField(primary_key=True)
    status = models.CharField(max_length=20)
    currentStudent = models.JSONField(null=True, blank=True)

class MedicalCertificate(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    certificateNumber = models.CharField(max_length=50, unique=True)
    studentId = models.CharField(max_length=50)
    studentName = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    yearOfStudy = models.IntegerField()
    issueDate = models.CharField(max_length=20)
    validFrom = models.CharField(max_length=20)
    validTo = models.CharField(max_length=20)
    daysGranted = models.IntegerField()
    clinicalDiagnosis = models.TextField()
    clinicalDiagnosisAmharic = models.TextField(blank=True, null=True)
    purpose = models.CharField(max_length=50)
    purposeLabel = models.CharField(max_length=255)
    doctorName = models.CharField(max_length=100)
    doctorTitle = models.CharField(max_length=100)
    doctorLicenseNo = models.CharField(max_length=50)
    facultyDeanNotified = models.BooleanField(default=False)
    deanApproved = models.BooleanField(default=False)
    deanApprovedAt = models.CharField(max_length=50, blank=True, null=True)
    deanName = models.CharField(max_length=100, blank=True, null=True)
    qrVerificationCode = models.CharField(max_length=100)
    status = models.CharField(max_length=20)
    remarks = models.TextField(blank=True, null=True)

class CampusOutbreakZone(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    blockName = models.CharField(max_length=100)
    campusArea = models.CharField(max_length=50)
    totalResidents = models.IntegerField()
    activeCases = models.IntegerField()
    primarySyndrome = models.CharField(max_length=100)
    diningHallSource = models.CharField(max_length=100)
    riskLevel = models.CharField(max_length=20)
    sanitationDispatched = models.BooleanField(default=False)
    waterChlorinationStatus = models.CharField(max_length=30)
    lastInspectionDate = models.CharField(max_length=50)

class BloodDonorRecord(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    studentId = models.CharField(max_length=50)
    fullName = models.CharField(max_length=100)
    gender = models.CharField(max_length=1)
    bloodGroup = models.CharField(max_length=5)
    department = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    dormBlock = models.CharField(max_length=100)
    lastDonated = models.CharField(max_length=20)
    eligible = models.BooleanField(default=True)
    onCallAvailable = models.BooleanField(default=True)

class AmbulanceUnit(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    unitName = models.CharField(max_length=100)
    plateNumber = models.CharField(max_length=50)
    baseStation = models.CharField(max_length=100)
    driverName = models.CharField(max_length=100)
    driverPhone = models.CharField(max_length=20)
    paramedicName = models.CharField(max_length=100)
    status = models.CharField(max_length=30)
    currentMission = models.JSONField(null=True, blank=True)

# --- DYNAMIC MODELS ---

class Doctor(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.name} ({self.title})"

class Department(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class LabTest(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    code = models.CharField(max_length=20)
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Hospital(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    name = models.CharField(max_length=150)

    def __str__(self):
        return self.name

class DiagnosisPreset(models.Model):
    id = models.CharField(primary_key=True, max_length=50)
    nameEn = models.CharField(max_length=150)
    nameAm = models.CharField(max_length=150, blank=True, null=True)

    def __str__(self):
        return self.nameEn
