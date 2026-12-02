# Ournotify Support — API Documentation

> Generated from client-side source code inspection. Response schemas reflect the exact fields read by the mobile app.

## Base URLs

| Service | Base URL | Client | Source |
| :--- | :--- | :--- | :--- |
| **Ournotify Backend** | `http://ournotify.com/administration/call_service.php` | `api.get` (`XMLHttpRequest`) / `Axios.get` | [Api.js](src/screens/Api.js#L1) |
| **Reverse Geocoding (Nominatim)** | `http://185.247.117.68/nominatim/reverse.php` | `Axios.get` | [SelectedVehicle.js](src/screens/SelectedVehicle.js#L159) |

All Ournotify backend requests use HTTP **GET** with a `tab` query parameter selecting the action.

---

## Endpoint Summary

| # | `tab` / Endpoint | Screen | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `login` | `Login` | Authenticate support user |
| 2 | `update_device_id` | `Support` | Register Expo push notification token |
| 3 | `get_pending_tickets` | `SupportCenter` | Fetch pending support tickets |
| 4 | `get_resolved_tickets` | `SupportCenter` | Fetch resolved support tickets |
| 5 | `get_notresolved_tickets` | `SupportCenter` | Fetch unresolved support tickets |
| 6 | `take_control` | `SupportCenter` | Assign a pending ticket to the current user |
| 7 | `update_status` | `SupportCenter` | Update ticket status (reopen / resolve / unresolve) |
| 8 | `get_all_vehicles` | `Vehicle` | List all vehicle numbers |
| 9 | `get_vehicle_location` | `SelectedVehicle` | Get live telemetry, coordinates, and subscription info for a vehicle |
| 10 | `engine` | `SelectedVehicle` | Send engine stop/resume command |
| 11 | `location` | `SelectedVehicle` | Report/log a vehicle's coordinates and address |
| 12 | `get_expire` | `VehicleExpiry` | List devices/vehicles with expiry dates |
| 13 | `get_contact` | `SupportTickets` | List customer contact/support tickets |
| 14 | `update_contact_status` | `SupportTickets` | Mark a customer contact ticket as resolved |
| 15 | Nominatim `reverse.php` | `SelectedVehicle` | Reverse geocode latitude/longitude to a street address |

---

## 1. Authentication

### `GET ?tab=login`
- **Caller:** [Login.js](src/screens/Login.js#L41-L53)
- **Query Parameters:**
  - `tab` (`string`, required): `"login"`
  - `username` (`string`, required): User's email/username
  - `password` (`string`, required): User's password
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (returned on failure, e.g. when status != 1)",
    "details": {
      "id": "string | number (stored in AsyncStorage under 'user' and used as user_id)"
    }
  }
  ```

---

## 2. Push Notifications

### `GET ?tab=update_device_id`
- **Caller:** [Support.js](src/screens/Support.js#L71-L82)
- **Query Parameters:**
  - `tab` (`string`, required): `"update_device_id"`
  - `device_id` (`string`, required): Expo push token (`Notifications.getExpoPushTokenAsync()`)
  - `user_id` (`string | number`, required): Logged-in user's `details.id`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)"
  }
  ```

---

## 3. Support Center Tickets

### `GET ?tab=get_pending_tickets`
- **Caller:** [SupportCenter.js](src/screens/SupportCenter.js#L128-L146), [list_pendding](src/screens/SupportCenter.js#L468-L666)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_pending_tickets"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      {
        "id": "string | number",
        "customer": "string",
        "details": "string (issue description, also used for search filtering)",
        "last_note": "string | null",
        "name": "string (assigned agent name)",
        "assigned": "number | string (0 or 1 = unassigned/claimable; user_id = assigned to current user)",
        "dated": "string (YYYY-MM-DD HH:mm:ss)",
        "vehicle": "string (vehicle number)",
        "expires": "string (YYYY-MM-DD HH:mm:ss)",
        "nic": "string (CNIC)",
        "pins": "string (comma-separated, e.g. 'pin1,pin2')",
        "phone": "string (primary phone)",
        "sec_phone": "string (secondary phone)"
      }
    ]
  }
  ```

### `GET ?tab=get_resolved_tickets`
- **Caller:** [SupportCenter.js](src/screens/SupportCenter.js#L74-L93), [list_Resolved](src/screens/SupportCenter.js#L669-L689)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_resolved_tickets"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      {
        "customer": "string",
        "details": "string (issue description, also used for search filtering)",
        "resolve_date": "string (YYYY-MM-DD HH:mm:ss)",
        "note": "string",
        "name": "string (resolved by agent name)"
      }
    ]
  }
  ```

### `GET ?tab=get_notresolved_tickets`
- **Caller:** [SupportCenter.js](src/screens/SupportCenter.js#L101-L120), [list_UnResolved](src/screens/SupportCenter.js#L691-L732)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_notresolved_tickets"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      {
        "id": "string | number",
        "customer": "string",
        "details": "string (issue description, also used for search filtering)",
        "note": "string",
        "name": "string (assigned agent name)"
      }
    ]
  }
  ```

### `GET ?tab=take_control`
- **Caller:** [SupportCenter.js](src/screens/SupportCenter.js#L737-L747)
- **Query Parameters:**
  - `tab` (`string`, required): `"take_control"`
  - `user_id` (`string | number`, required): Current user's `details.id`
  - `id` (`string | number`, required): Ticket `id`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)"
  }
  ```

### `GET ?tab=update_status`
- **Caller:** [SupportCenter.js](src/screens/SupportCenter.js#L756-L778)
- **Query Parameters:**
  - `tab` (`string`, required): `"update_status"`
  - `status` (`number`, required):
    - `0` = Reopen / Take over from Unresolved (triggers `take_control` afterward)
    - `1` = Resolved
    - `2` = Not Resolved
  - `id` (`string | number`, required): Ticket `id`
  - `msg` (`string`, optional): Resolution/status note entered by the agent (undefined when `status == 0`)
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert on both success and failure)"
  }
  ```

---

## 4. Vehicles & Tracking

### `GET ?tab=get_all_vehicles`
- **Caller:** [Vehicle.js](src/screens/Vehicle.js#L40-L56)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_all_vehicles"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      "string (vehicle number)"
    ]
  }
  ```

### `GET ?tab=get_vehicle_location`
- **Caller:** [SelectedVehicle.js](src/screens/SelectedVehicle.js#L79-L131) (called via `Axios.get` with `http://ournotify.com/administration//call_service.php`)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_vehicle_location"`
  - `vehicle_no` (`string`, required): Vehicle number
- **Response Schema:**
  ```json
  {
    "code": 0,
    "result": {
      "deviceid": "string | number",
      "customer_name": "string",
      "pin": "string",
      "epin": "string (emergency pin)",
      "latitude": "string | number (parsed via parseFloat)",
      "longitude": "string | number (parsed via parseFloat)",
      "sub_type": "number (1 = 'Owner ship', otherwise 'Rental')",
      "sub_ends": "string (YYYY-MM-DD HH:mm:ss)",
      "time": "string (YYYY-MM-DD HH:mm:ss)",
      "speed": "string | number",
      "attributes": {
        "ignition": "boolean",
        "motion": "boolean"
      }
    }
  }
  ```
  > If `code != 0` or `result == null`, the app alerts `"No Data Found!"` and navigates back.

### `GET ?tab=engine`
- **Caller:** [SelectedVehicle.js](src/screens/SelectedVehicle.js#L189-L207)
- **Query Parameters:**
  - `tab` (`string`, required): `"engine"`
  - `deviceId` (`string | number`, required): Vehicle `deviceid`
  - `action` (`string`, required): `"engineResume"` (when ON) or `"engineStop"` (when OFF)
- **Response Schema:**
  ```json
  {
    "code": 0,
    "msg": "string (shown in alert if code != 0)"
  }
  ```

### `GET ?tab=location`
- **Caller:** [SelectedVehicle.js](src/screens/SelectedVehicle.js#L492-L508)
- **Query Parameters:**
  - `tab` (`string`, required): `"location"`
  - `lat` (`number`, required): Vehicle latitude
  - `lng` (`number`, required): Vehicle longitude
  - `address` (`string | null`, required): Reverse-geocoded address
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)"
  }
  ```

---

## 5. Device Expiry

### `GET ?tab=get_expire`
- **Caller:** [VehicleExpiry.js](src/screens/VehicleExpiry.js#L97-L148)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_expire"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      {
        "username": "string (customer name, also used for search filtering)",
        "expires_on": "string",
        "vehicle": "string",
        "contact_number": "string"
      }
    ]
  }
  ```

---

## 6. Contact / Support Tickets

### `GET ?tab=get_contact`
- **Caller:** [SupportTickets.js](src/screens/SupportTickets.js#L73-L93), [printContacts](src/screens/SupportTickets.js#L116-L176)
- **Query Parameters:**
  - `tab` (`string`, required): `"get_contact"`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)",
    "data": [
      {
        "id": "string | number",
        "name": "string (customer name)",
        "subject": "string",
        "message": "string",
        "phone": "string",
        "contact_number": "string (used for tel: link)",
        "type": "string ('0' = From Login, '1' = From App, '2' = From Web)",
        "dated": "string (YYYY-MM-DD HH:mm:ss)"
      }
    ]
  }
  ```

### `GET ?tab=update_contact_status`
- **Caller:** [SupportTickets.js](src/screens/SupportTickets.js#L95-L114)
- **Query Parameters:**
  - `tab` (`string`, required): `"update_contact_status"`
  - `status` (`number`, required): `1` (hardcoded)
  - `id` (`string | number`, required): Contact ticket `id`
- **Response Schema:**
  ```json
  {
    "status": 1,
    "msg": "string (shown in alert if status != 1)"
  }
  ```

---

## 7. External: Reverse Geocoding (Nominatim)

### `GET http://185.247.117.68/nominatim/reverse.php`
- **Caller:** [SelectedVehicle.js](src/screens/SelectedVehicle.js#L159-L179)
- **Query Parameters:**
  - `lat` (`number | string`, required): Latitude
  - `lon` (`number | string`, required): Longitude
  - `zoom` (`number`, fixed): `18`
  - `format` (`string`, fixed): `"json"`
- **Response Schema:**
  ```json
  {
    "display_name": "string | null (falls back to 'No Address Found' when null)"
  }
  ```

