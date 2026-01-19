#!/usr/bin/env python
"""Script to clear all experiences from the database"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.database import SessionLocal
from app.db.models import Experience, Bookmark, User

def clear_all_data():
    """Clear all experiences, bookmarks, and users from the database"""
    db = SessionLocal()
    try:
        print("\n" + "="*60)
        print("CLEARING ALL DATA - FRESH START")
        print("="*60)
        
        # Count before deletion
        experience_count = db.query(Experience).count()
        bookmark_count = db.query(Bookmark).count()
        user_count = db.query(User).count()
        
        print(f"\nFound:")
        print(f"  - {user_count} users")
        print(f"  - {experience_count} experiences")
        print(f"  - {bookmark_count} bookmarks")
        
        if experience_count == 0 and bookmark_count == 0 and user_count == 0:
            print("\n✓ Database is already empty!")
            return
        
        # Delete all bookmarks first (they reference experiences)
        deleted_bookmarks = db.query(Bookmark).delete()
        print(f"\nDeleted {deleted_bookmarks} bookmarks")
        
        # Delete all experiences
        deleted_experiences = db.query(Experience).delete()
        print(f"Deleted {deleted_experiences} experiences")
        
        # Delete all users
        deleted_users = db.query(User).delete()
        print(f"Deleted {deleted_users} users")
        
        # Commit changes
        db.commit()
        
        print("\n" + "="*60)
        print("✓ SUCCESS! All data cleared!")
        print("="*60)
        print("\nDatabase is now completely fresh!")
        print("You can now sign up with any email address.")
        print("="*60 + "\n")
        
    except Exception as e:
        db.rollback()
        print("\n" + "="*60)
        print("✗ ERROR!")
        print("="*60)
        print(f"\nError: {e}")
        import traceback
        traceback.print_exc()
        print("="*60 + "\n")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    confirm = input("\n⚠️  WARNING: This will delete ALL users, experiences, and bookmarks!\nAre you sure? (yes/no): ").strip().lower()
    if confirm == "yes":
        clear_all_data()
    else:
        print("\nOperation cancelled.\n")
