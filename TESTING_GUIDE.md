# 🧪 Testing Guide - Complete Integration

## 🚀 Quick Start

```bash
# Terminal 1 - Start Backend
cd backend
npm run dev

# Terminal 2 - Start Frontend
cd client
npm start
```

Then open `http://localhost:3000`

---

## 🔑 Test Credentials

| Role          | Email                | Password   | What You Can Do                  |
| ------------- | -------------------- | ---------- | -------------------------------- |
| **Admin**     | admin@company.com    | admin123   | Everything - full system control |
| **Manager 1** | manager1@company.com | manager123 | Manage CC001 assets              |
| **Manager 2** | manager2@company.com | manager123 | Manage CC002 assets              |
| **Manager 3** | manager3@company.com | manager123 | Manage CC003 assets              |

---

## ✅ Admin Dashboard - Test Checklist

### Basic Asset Management

- [ ] **View Assets** - Should see 15 assets from seed data
- [ ] **Add New Asset** - Click "Add New Asset", fill form, submit
  - Check: Asset appears in table immediately
- [ ] **Assign Asset** - Click "Assign" on available asset
  - Fill employee details
  - Check: Asset status changes to "Assigned"
- [ ] **Search Assets** - Type serial number/CC ID in search
  - Check: Filtered results appear

### Request Workflow

- [ ] **View Pending Requests** - Should see seeded requests
- [ ] **Approve Request** - Click "Approve" on a request
  - Check: Request disappears from queue
  - Check: Assets refresh automatically
- [ ] **Reject Request** - Click "Reject", enter reason
  - Check: Rejection reason saved
  - Check: Request removed from queue

### Transfer Workflow

- [ ] **View Transfer Requests** - Should see seeded transfers
- [ ] **Approve Transfer** - Click "Approve" on transfer request
  - Check: Transfer removed from queue
  - Check: Asset employee info updates
- [ ] **Reject Transfer** - Click "Reject", enter reason
  - Check: Transfer removed from queue

### Advanced Operations

- [ ] **Move to Inventory** - Click "Move to Inventory" on assigned asset
  - Enter reason
  - Check: Asset moves to "Archived/Stored Inventory" section
- [ ] **Reissue Asset** - Go to "Returned Assets", click "Reissue"
  - Fill new employee details
  - Check: Asset returns to main table as "Assigned"
- [ ] **Edit Employee** - Click edit icon next to employee ID
  - Modify employee details
  - Check: Details update across all assets

### Bulk Operations

- [ ] **Bulk Upload** - Click "Upload/Delete"
  - Select Excel/CSV file
  - Enter Cost Center ID
  - Upload
  - Check: New assets appear, summary shown
- [ ] **Bulk Delete** - In upload popup
  - Enter Cost Center ID
  - Click "Delete Assets by CC ID"
  - Check: All assets for that CC deleted
- [ ] **Generate Report** - Enter CC ID, click "Generate Report"
  - Check: CSV file downloads automatically

### UI Features

- [ ] **Pagination** - If >100 assets, check Previous/Next buttons
- [ ] **View All/Show Less** - Toggle between 5 and all assets on page
- [ ] **Profile** - Click profile icon, check user details
- [ ] **Logout** - Click logout, redirects to login

---

## ✅ Manager Dashboard - Test Checklist

### Basic Asset Management

- [ ] **View Assets** - Should only see assets in your managed CCs
- [ ] **Add New Asset** - Click "Add New Asset"
  - Fill form
  - Check: Asset added to database
- [ ] **Assign Asset** - Click "Assign" on available asset
  - Fill employee details
  - Check: Asset assigned in database
- [ ] **Search Assets** - Search by serial/CC/employee ID

### Request Submission

- [ ] **Submit Return Request** - Click "Return" on assigned asset
  - Enter reason (max 25 words)
  - Submit
  - Check: Request sent to admin (visible in admin dashboard)
- [ ] **Submit Replacement Request** - Click "Replace" on assigned asset
  - Enter reason
  - Check: Request appears in admin queue

### Transfer Request

- [ ] **Request Transfer** - Click edit icon next to employee
  - Enter new manager details
  - Submit
  - Check: Transfer request appears in admin dashboard

### Bulk Operations

- [ ] **Bulk Upload** - Upload CSV/Excel file
  - Check: Assets added to database
- [ ] **Generate Report** - Enter CC ID, generate
  - Check: CSV downloads
- [ ] **Bulk Delete** - Delete by Cost Center
  - Check: Assets removed from database

### UI Features

- [ ] **Cost Center Filtering** - Should only see your CCs highlighted
- [ ] **Pagination** - Navigate if >100 assets
- [ ] **Profile** - View your manager details
- [ ] **Logout** - Logout and check token cleared

---

## 🐛 Common Test Scenarios

### Scenario 1: Complete Asset Lifecycle

1. Admin adds new asset → **Available**
2. Manager assigns to employee → **Assigned**
3. Manager requests return → **Pending Request**
4. Admin approves → **Asset returned**
5. Admin reissues to new employee → **Assigned again**
6. Admin archives asset → **In Storage**

### Scenario 2: Employee Transfer

1. Manager A has employee with asset
2. Manager A requests transfer to Manager B
3. Admin sees transfer request
4. Admin approves transfer
5. Asset employee info shows new manager

### Scenario 3: Bulk Operations

1. Admin uploads 50 assets via CSV
2. All 50 appear in database
3. Admin generates report for CC001
4. CSV downloads with all CC001 assets
5. Admin bulk deletes CC001 assets
6. All CC001 assets moved to archive

---

## ✅ Expected Behavior

### After Login

- ✅ Loading screen appears briefly
- ✅ Dashboard loads with real data from database
- ✅ All metrics calculated correctly
- ✅ User profile shows logged-in user details

### After Any Operation

- ✅ Success message appears
- ✅ Data refreshes automatically from backend
- ✅ No page reload needed
- ✅ Changes persist across sessions

### Error Cases

- ✅ Network errors show user-friendly messages
- ✅ Validation errors appear before API call
- ✅ 401 errors auto-redirect to login
- ✅ Duplicate entries prevented

---

## 📊 Data Flow Test

### Test: Add Asset → Assign → Request Return → Approve

**Steps:**

1. Login as Admin
2. Add new asset "TEST-001"
   - **Expected:** Appears in asset table, status "Available"
3. Assign to employee "EMP001"
   - **Expected:** Status changes to "Assigned"
4. Logout, login as Manager
5. Find asset "TEST-001", click "Return"
   - **Expected:** Request submitted message
6. Logout, login as Admin
7. Check Request Queue
   - **Expected:** "TEST-001" return request visible
8. Click "Approve"
   - **Expected:** Request removed, asset status updated

**Result:** Full workflow from creation to return complete! ✅

---

## 🎯 Performance Checks

- [ ] Dashboard loads in <2 seconds
- [ ] API calls complete quickly
- [ ] No console errors
- [ ] No network errors
- [ ] Pagination works smoothly
- [ ] File uploads process correctly
- [ ] CSV downloads immediately

---

## 🔍 Debug Checklist

If something doesn't work:

1. **Check Backend is Running**

   ```bash
   # Should see: "Server running on port 5000"
   ```

2. **Check Database is Seeded**

   ```bash
   cd backend
   npm run seed:all
   ```

3. **Check Browser Console**

   - Open DevTools (F12)
   - Look for errors in Console tab
   - Check Network tab for failed requests

4. **Check Token**

   - Open DevTools → Application → Local Storage
   - Should see `token` and `user` entries

5. **Check API Responses**
   - Network tab → Click on any API call
   - Check Response tab
   - Should see `{ "success": true, ... }`

---

## 🎉 Success Criteria

Your integration is successful if:

- ✅ Login works and redirects correctly
- ✅ Dashboards load real data from database
- ✅ All buttons/forms save to database
- ✅ Data refreshes after operations
- ✅ No console errors
- ✅ All workflows complete successfully

**If all checkboxes are ticked, you have a FULLY FUNCTIONAL SYSTEM!** 🎊

---

**Happy Testing!** 🚀 Your complete asset tracking system is ready to use!
