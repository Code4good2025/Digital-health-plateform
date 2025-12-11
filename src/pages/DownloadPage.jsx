import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function DownloadPage(){
  return (
    <div className="flex h-screen">
      <Sidebar role="patient" />
      <div className="flex-1">
        <Header title="Download" userRole="guest" />
        <main className="p-6">
          <div className="bg-white p-6 rounded shadow max-w-3xl">
            <h3 className="text-2xl font-semibold mb-4">Download Digital Health Platform</h3>
            <p className="text-sm text-gray-600 mb-4">Choose a package compatible with your device. These are installer packages and ZIP archives for self-hosting or installing on devices.</p>

            <div className="space-y-4">
              <div className="p-4 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">Platform ZIP (Self-host)</div>
                  <div className="text-sm text-gray-600">Download the full frontend + backend source as a ZIP for self-hosting.</div>
                </div>
                <a href="/downloads/dhp-app.zip" className="px-4 py-2 bg-blue-600 text-white rounded">Download ZIP</a>
              </div>

              <div className="p-4 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">Android APK</div>
                  <div className="text-sm text-gray-600">Install on Android devices (APK). For production, use Play Store distribution.</div>
                </div>
                <a href="/downloads/dhp-app.apk" className="px-4 py-2 bg-green-600 text-white rounded">Download APK</a>
              </div>

              <div className="p-4 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">iOS / TestFlight Instructions</div>
                  <div className="text-sm text-gray-600">iOS apps require App Store or TestFlight. Download instructions and an IPA placeholder are provided.</div>
                </div>
                <a href="/downloads/dhp-ios.txt" className="px-4 py-2 bg-indigo-600 text-white rounded">Download Instructions</a>
              </div>

              <div className="p-4 border rounded">
                <div className="font-medium mb-2">Manual Install Notes</div>
                <ul className="list-disc pl-5 text-sm text-gray-600">
                  <li>ZIP: Unzip and follow README in root for server requirements (Node.js, npm, env vars).</li>
                  <li>APK: Enable "Unknown sources" on Android and install the APK.</li>
                  <li>iOS: Use TestFlight or App Store. For enterprise installs, install the IPA via MDM.</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
