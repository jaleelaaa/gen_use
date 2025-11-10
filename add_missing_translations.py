"""
Script to add missing translation keys identified from E2E test failures
"""

import json

# Define all missing translation keys based on test failures
MISSING_KEYS_EN = {
    "common": {
        "error": "Error",
        "refresh": "Refresh"
    },
    "nav": {
        "search": "Search",
        "books": "Books"
    },
    "inventory": {
        "hub": {
            "title": "Inventory Hub",
            "subtitle": "Manage your library collection"
        },
        "tabs": {
            "instances": "Instances",
            "instances.desc": "Bibliographic records",
            "holdings": "Holdings",
            "holdings.desc": "Location and availability",
            "items": "Items",
            "items.desc": "Individual copies"
        },
        "subtitle": "Browse and manage library resources",
        "newInstance": "New Instance",
        "noInstances": "No instances found",
        "noInstances.desc": "Start by creating a new instance",
        "searchPlaceholder": "Search instances..."
    },
    "circulation": {
        "checkout": {
            "title": "Check Out",
            "userBarcode": "User Barcode",
            "itemBarcode": "Item Barcode",
            "button": "Check Out"
        },
        "checkin": {
            "title": "Check In"
        },
        "renew": {
            "title": "Renew"
        },
        "instructions": {
            "title": "Instructions",
            "scanner": "Use a barcode scanner for faster processing",
            "checkout": "Enter user barcode, then scan items to check out",
            "checkin": "Scan returned items to check them in",
            "renew": "Select items to renew their loan period",
            "recent": "Recent transactions will appear here"
        },
        "recentTransactions": "Recent Transactions",
        "noTransactions": "No recent transactions"
    },
    "settings": {
        "title": "Settings",
        "subtitle": "Configure system settings",
        "tabs": {
            "locations": "Locations",
            "libraries": "Libraries",
            "feePolicy": "Fee Policies",
            "feePolicies": "Fee Policies",
            "loanPolicies": "Loan Policies"
        }
    },
    "locations": {
        "title": "Locations",
        "subtitle": "Manage library locations",
        "new": "New Location",
        "filterByLibrary": "Filter by Library",
        "allLibraries": "All Libraries",
        "filterByStatus": "Filter by Status",
        "allStatuses": "All Statuses",
        "noLocations": "No locations found",
        "noLocations.desc": "Create your first location"
    },
    "reports": {
        "title": "Reports",
        "subtitle": "Generate and view reports",
        "generateReport": "Generate Report",
        "generateDesc": "Create reports for analysis",
        "form": {
            "reportType": "Report Type",
            "exportFormat": "Export Format",
            "startDate": "Start Date",
            "endDate": "End Date"
        },
        "types": {
            "circulation": "Circulation Report"
        },
        "formats": {
            "csv": "CSV"
        },
        "generate": "Generate",
        "titles": {
            "circulation": "Circulation Statistics"
        }
    },
    "fees": {
        "subtitle": "Manage fines and fees",
        "newFee": "New Fee",
        "filters": {
            "allStatuses": "All Statuses",
            "allTypes": "All Types"
        },
        "noFees": "No fees found",
        "noFeesMatchingCriteria": "No fees match your criteria",
        "authenticated": "Authenticated"
    },
    "search": {
        "retryLater": "Retry later"
    }
}

MISSING_KEYS_AR = {
    "common": {
        "error": "خطأ",
        "refresh": "تحديث"
    },
    "nav": {
        "search": "بحث",
        "books": "الكتب"
    },
    "inventory": {
        "hub": {
            "title": "مركز المخزون",
            "subtitle": "إدارة مجموعة المكتبة"
        },
        "tabs": {
            "instances": "السجلات",
            "instances.desc": "السجلات الببليوغرافية",
            "holdings": "المقتنيات",
            "holdings.desc": "الموقع والتوفر",
            "items": "المواد",
            "items.desc": "النسخ الفردية"
        },
        "subtitle": "تصفح وإدارة موارد المكتبة",
        "newInstance": "سجل جديد",
        "noInstances": "لم يتم العثور على سجلات",
        "noInstances.desc": "ابدأ بإنشاء سجل جديد",
        "searchPlaceholder": "بحث في السجلات..."
    },
    "circulation": {
        "checkout": {
            "title": "الإعارة",
            "userBarcode": "الرمز الشريطي للمستخدم",
            "itemBarcode": "الرمز الشريطي للمادة",
            "button": "إعارة"
        },
        "checkin": {
            "title": "الإرجاع"
        },
        "renew": {
            "title": "تجديد"
        },
        "instructions": {
            "title": "التعليمات",
            "scanner": "استخدم ماسح الرمز الشريطي لمعالجة أسرع",
            "checkout": "أدخل الرمز الشريطي للمستخدم، ثم امسح المواد للإعارة",
            "checkin": "امسح المواد المُرجعة لإعادة تسجيلها",
            "renew": "حدد المواد لتجديد فترة الإعارة",
            "recent": "ستظهر المعاملات الأخيرة هنا"
        },
        "recentTransactions": "المعاملات الأخيرة",
        "noTransactions": "لا توجد معاملات حديثة"
    },
    "settings": {
        "title": "الإعدادات",
        "subtitle": "تكوين إعدادات النظام",
        "tabs": {
            "locations": "المواقع",
            "libraries": "المكتبات",
            "feePolicy": "سياسات الرسوم",
            "feePolicies": "سياسات الرسوم",
            "loanPolicies": "سياسات الإعارة"
        }
    },
    "locations": {
        "title": "المواقع",
        "subtitle": "إدارة مواقع المكتبة",
        "new": "موقع جديد",
        "filterByLibrary": "تصفية حسب المكتبة",
        "allLibraries": "جميع المكتبات",
        "filterByStatus": "تصفية حسب الحالة",
        "allStatuses": "جميع الحالات",
        "noLocations": "لم يتم العثور على مواقع",
        "noLocations.desc": "أنشئ موقعك الأول"
    },
    "reports": {
        "title": "التقارير",
        "subtitle": "إنشاء وعرض التقارير",
        "generateReport": "إنشاء تقرير",
        "generateDesc": "إنشاء تقارير للتحليل",
        "form": {
            "reportType": "نوع التقرير",
            "exportFormat": "تنسيق التصدير",
            "startDate": "تاريخ البداية",
            "endDate": "تاريخ النهاية"
        },
        "types": {
            "circulation": "تقرير التداول"
        },
        "formats": {
            "csv": "CSV"
        },
        "generate": "إنشاء",
        "titles": {
            "circulation": "إحصائيات التداول"
        }
    },
    "fees": {
        "subtitle": "إدارة الغرامات والرسوم",
        "newFee": "رسم جديد",
        "filters": {
            "allStatuses": "جميع الحالات",
            "allTypes": "جميع الأنواع"
        },
        "noFees": "لم يتم العثور على رسوم",
        "noFeesMatchingCriteria": "لا توجد رسوم تطابق معاييرك",
        "authenticated": "مصادق عليه"
    },
    "search": {
        "retryLater": "أعد المحاولة لاحقاً"
    }
}

def deep_merge(base_dict, new_dict):
    """Recursively merge nested dictionaries"""
    for key, value in new_dict.items():
        if key in base_dict and isinstance(base_dict[key], dict) and isinstance(value, dict):
            deep_merge(base_dict[key], value)
        else:
            base_dict[key] = value

def add_missing_translations():
    """Add missing translation keys to English and Arabic files"""

    # Paths to translation files
    en_file = r"E:\Library-Management Project\lbs-agen-use\frontend\src\i18n\locales\en\translation.json"
    ar_file = r"E:\Library-Management Project\lbs-agen-use\frontend\src\i18n\locales\ar\translation.json"

    # Update English translations
    print("Updating English translations...")
    with open(en_file, 'r', encoding='utf-8') as f:
        en_data = json.load(f)

    deep_merge(en_data, MISSING_KEYS_EN)

    with open(en_file, 'w', encoding='utf-8') as f:
        json.dump(en_data, f, ensure_ascii=False, indent=2)

    print(f"[OK] Updated {en_file}")

    # Update Arabic translations
    print("Updating Arabic translations...")
    with open(ar_file, 'r', encoding='utf-8') as f:
        ar_data = json.load(f)

    deep_merge(ar_data, MISSING_KEYS_AR)

    with open(ar_file, 'w', encoding='utf-8') as f:
        json.dump(ar_data, f, ensure_ascii=False, indent=2)

    print(f"[OK] Updated {ar_file}")

    print("\n[SUCCESS] All missing translation keys have been added!")
    print(f"   - English: {len(str(MISSING_KEYS_EN))} characters of new keys")
    print(f"   - Arabic: {len(str(MISSING_KEYS_AR))} characters of new keys")

if __name__ == "__main__":
    add_missing_translations()
