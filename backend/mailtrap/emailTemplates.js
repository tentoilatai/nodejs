export const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Verify Your Email</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello,</p>
    <p>Thank you for signing up! Your verification code is:</p>
    <div style="text-align: center; margin: 30px 0;">
      <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #4CAF50;">{verificationCode}</span>
    </div>
    <p>Enter this code on the verification page to complete your registration.</p>
    <p>This code will expire in 15 minutes for security reasons.</p>
    <p>If you didn't create an account with us, please ignore this email.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

export const PASSWORD_RESET_SUCCESS_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Successful</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Password Reset Successful</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello,</p>
    <p>We're writing to confirm that your password has been successfully reset.</p>
    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #4CAF50; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>
    <p>If you did not initiate this password reset, please contact our support team immediately.</p>
    <p>For security reasons, we recommend that you:</p>
    <ul>
      <li>Use a strong, unique password</li>
      <li>Enable two-factor authentication if available</li>
      <li>Avoid using the same password across multiple sites</li>
    </ul>
    <p>Thank you for helping us keep your account secure.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

export const PASSWORD_RESET_REQUEST_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Password Reset</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello,</p>
    <p>We received a request to reset your password. If you didn't make this request, please ignore this email.</p>
    <p>To reset your password, click the button below:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="{resetURL}" style="background-color: #4CAF50; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
    </div>
    <p>This link will expire in 1 hour for security reasons.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

export const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Our Platform</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4CAF50, #45a049); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">Welcome to Our Platform!</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello {name},</p>
    <p>Thank you for verifying your email address. We're excited to have you on board!</p>
    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #4CAF50; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>
    <p>You can now access all the features of our platform:</p>
    <ul>
      <li>Secure authentication</li>
      <li>Password reset functionality</li>
      <li>And much more!</li>
    </ul>
    <p>If you have any questions or need assistance, feel free to reach out to our support team.</p>
    <p>Best regards,<br>Your App Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// Account Deleted Email Template
export const ACCOUNT_DELETED_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Deleted</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #dc3545, #c82333); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">⚠️ Account Deleted</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>This email confirms that your account (<strong>{userEmail}</strong>) has been deleted from our system.</p>
    
    <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0;">
      <strong>Action Details:</strong><br>
      <strong>Performed by:</strong> {performedBy}<br>
      <strong>Date & Time:</strong> {timestamp}<br>
      <strong>Reason:</strong> {reason}
    </div>

    <p><strong>What this means:</strong></p>
    <ul>
      <li>Your account has been marked as deleted in our system</li>
      <li>You will no longer be able to log in</li>
      <li>Your data is preserved for compliance purposes</li>
      <li>You can contact support if you believe this was done in error</li>
    </ul>

    <p>If you did not request this action or believe this was done in error, please contact our support team immediately at <a href="mailto:iam@kaiz.vn">iam@kaiz.vn</a>.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// User Banned Email Template
export const USER_BANNED_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Banned</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #dc3545, #c82333); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">⛔ Account Banned</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>Your account (<strong>{userEmail}</strong>) has been banned from our platform.</p>
    
    <div style="background-color: #f8d7da; border-left: 4px solid #dc3545; padding: 15px; margin: 20px 0;">
      <strong>Ban Details:</strong><br>
      <strong>Banned by:</strong> {bannedBy}<br>
      <strong>Date & Time:</strong> {timestamp}<br>
      <strong>Reason:</strong> {reason}
    </div>

    <p><strong>What this means:</strong></p>
    <ul>
      <li>You cannot log in to your account</li>
      <li>Access to all platform features is restricted</li>
      <li>This action may be temporary or permanent</li>
    </ul>

    <p>If you believe this ban was issued in error or would like to appeal, please contact our support team at <a href="mailto:iam@kaiz.vn">iam@kaiz.vn</a>.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// User Unbanned Email Template
export const USER_UNBANNED_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Unbanned</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #28a745, #218838); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">✅ Account Unbanned</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>Good news! Your account (<strong>{userEmail}</strong>) has been unbanned.</p>
    
    <div style="background-color: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0;">
      <strong>Unban Details:</strong><br>
      <strong>Unbanned by:</strong> {unbannedBy}<br>
      <strong>Date & Time:</strong> {timestamp}
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #28a745; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>

    <p><strong>You can now:</strong></p>
    <ul>
      <li>Log in to your account</li>
      <li>Access all platform features</li>
      <li>Resume your normal activities</li>
    </ul>

    <p>Please review our terms of service to ensure compliance going forward.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// Role Changed Email Template
export const ROLE_CHANGED_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Role Changed</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #007bff, #0056b3); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">🔄 Account Role Changed</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>Your account role has been updated.</p>
    
    <div style="background-color: #cfe2ff; border-left: 4px solid #007bff; padding: 15px; margin: 20px 0;">
      <strong>Change Details:</strong><br>
      <strong>Changed by:</strong> {changedBy}<br>
      <strong>Date & Time:</strong> {timestamp}<br>
      <strong>Previous Role:</strong> {oldRole}<br>
      <strong>New Role:</strong> {newRole}
    </div>

    <p><strong>What this means:</strong></p>
    <ul>
      <li>Your access level has been modified</li>
      <li>You may have additional or restricted permissions</li>
      <li>Changes take effect immediately</li>
    </ul>

    <p>If you have questions about your new role or believe this change was made in error, please contact our support team at <a href="mailto:iam@kaiz.vn">iam@kaiz.vn</a>.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// Password Reset by Admin Template
export const PASSWORD_RESET_BY_ADMIN_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset by Admin</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #ffc107, #ff9800); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">⚠️ Password Reset by Administrator</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>Your account password has been reset by an administrator.</p>
    
    <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0;">
      <strong>Reset Details:</strong><br>
      <strong>Reset by:</strong> {resetBy}<br>
      <strong>Date & Time:</strong> {timestamp}
    </div>

    <p><strong>Important Security Notice:</strong></p>
    <ul>
      <li>A new temporary password has been set for your account</li>
      <li>Please log in with your new credentials as soon as possible</li>
      <li>Change your password immediately after logging in</li>
      <li>Enable two-factor authentication for added security</li>
    </ul>

    <p>If you did not request this password reset or have concerns about your account security, please contact our support team immediately at <a href="mailto:iam@kaiz.vn">iam@kaiz.vn</a>.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;

// Account Created by Admin Template
export const ACCOUNT_CREATED_BY_ADMIN_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Created</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #28a745, #218838); padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">🎉 Account Created</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>Hello <strong>{userName}</strong>,</p>
    <p>An account has been created for you on our platform by an administrator.</p>
    
    <div style="background-color: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0;">
      <strong>Account Details:</strong><br>
      <strong>Email:</strong> {userEmail}<br>
      <strong>Role:</strong> {userRole}<br>
      <strong>Created by:</strong> {createdBy}<br>
      <strong>Date & Time:</strong> {timestamp}
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #28a745; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>

    <p><strong>Next Steps:</strong></p>
    <ul>
      <li>Check your email for temporary password (separate email)</li>
      <li>Log in to the platform using your credentials</li>
      <li>Change your password after first login</li>
      <li>Complete your profile information</li>
    </ul>

    <p>If you have any questions or did not expect this account creation, please contact our support team at <a href="mailto:iam@kaiz.vn">iam@kaiz.vn</a>.</p>
    
    <p>Best regards,<br>Kaiz Support Team</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>This is an automated message, please do not reply to this email.</p>
  </div>
</body>
</html>
`;
