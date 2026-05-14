from fastapi import APIRouter

from app.models.business import BusinessProfile

router = APIRouter()

business_profile: BusinessProfile | None = None


@router.get("/business-profile", response_model=BusinessProfile | None)
def get_business_profile():
    return business_profile


@router.post("/business-profile", response_model=BusinessProfile)
def save_business_profile(profile: BusinessProfile):
    global business_profile
    business_profile = profile
    return business_profile

