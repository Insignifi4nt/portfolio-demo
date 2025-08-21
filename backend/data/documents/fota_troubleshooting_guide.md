# FOTA Update Troubleshooting Guide

## Overview
Firmware Over-The-Air (FOTA) updates are critical for maintaining device security and functionality in IoT deployments. This guide covers common issues and debugging strategies for FOTA update failures.

## Common FOTA Update Issues

### 1. Network Connectivity Problems
**Symptoms:**
- Update download fails with timeout errors
- Intermittent connection drops during update
- DNS resolution failures for update server

**Debugging Steps:**
1. Check network interface status: `ifconfig` or `ip addr show`
2. Test connectivity to update server: `ping update-server.domain.com`
3. Verify DNS resolution: `nslookup update-server.domain.com`
4. Check firewall rules and proxy settings
5. Monitor network traffic with `tcpdump` or `wireshark`

**Common Fixes:**
- Configure static IP if DHCP is unreliable
- Update CA certificates for HTTPS connections
- Adjust timeout values in update client configuration
- Implement retry logic with exponential backoff

### 2. Insufficient Storage Space
**Symptoms:**
- Update fails with "No space left on device" error
- Partial download completion
- System becomes unresponsive during update

**Debugging Steps:**
1. Check available disk space: `df -h`
2. Identify large files: `du -sh /* | sort -h`
3. Review update partition layout: `lsblk`
4. Check for temporary files in `/tmp` and `/var/log`

**Common Fixes:**
- Clean up log files and temporary data
- Implement A/B partition scheme for updates
- Add storage space monitoring to update client
- Use delta updates to reduce download size

### 3. Signature Verification Failures
**Symptoms:**
- Update package downloads successfully but fails verification
- "Invalid signature" or "Corrupted package" errors
- Update client refuses to install package

**Debugging Steps:**
1. Verify update package integrity: `sha256sum update.bin`
2. Check certificate validity: `openssl x509 -text -in cert.pem`
3. Test signature manually: `openssl dgst -verify pubkey.pem -signature sig.bin update.bin`
4. Review system clock accuracy: `timedatectl status`

**Common Fixes:**
- Ensure system time is synchronized (NTP)
- Update root certificates on device
- Verify signing process on server side
- Check for package corruption during download

### 4. Bootloader Issues
**Symptoms:**
- Device fails to boot after update
- Bootloader enters recovery mode
- Update appears successful but new firmware doesn't start

**Debugging Steps:**
1. Access bootloader console via serial port
2. Check bootloader environment variables: `printenv`
3. Verify partition table: `fdisk -l` or `parted -l`
4. Test firmware image manually: `bootm <address>`

**Common Fixes:**
- Implement fallback mechanism in bootloader
- Verify firmware image format and load address
- Update bootloader configuration
- Use redundant boot partitions

## Log Analysis Techniques

### Key Log Patterns to Monitor

**Network Issues:**
```
ERROR: Failed to connect to update server (timeout)
WARNING: Retrying download attempt 3/5
ERROR: SSL handshake failed with server
```

**Storage Issues:**
```
ERROR: Write failed: No space left on device
WARNING: Low disk space detected (< 100MB free)
ERROR: Failed to create temporary file
```

**Verification Issues:**
```
ERROR: Package signature verification failed
WARNING: Certificate expires in 30 days
ERROR: Package checksum mismatch
```

### Log File Locations
- Update client logs: `/var/log/fota-update.log`
- System logs: `/var/log/syslog` or `journalctl`
- Network logs: `/var/log/networking.log`
- Bootloader logs: Available via serial console

## Best Practices for FOTA Implementation

### 1. Robust Error Handling
- Implement comprehensive retry mechanisms
- Use exponential backoff for network operations
- Validate all inputs and handle edge cases
- Provide clear error messages for troubleshooting

### 2. Update Verification
- Always verify digital signatures
- Implement multi-stage verification process
- Check firmware compatibility before installation
- Maintain audit logs of all update attempts

### 3. Rollback Capabilities
- Implement automatic rollback on boot failure
- Keep previous firmware version accessible
- Use watchdog timers to detect system hangs
- Provide manual recovery mechanisms

### 4. Monitoring and Diagnostics
- Implement comprehensive logging
- Monitor update success rates across fleet
- Track common failure patterns
- Provide remote diagnostic capabilities

## Emergency Recovery Procedures

### 1. Serial Console Access
1. Connect serial adapter to debug UART pins
2. Configure terminal emulator (115200 baud, 8N1)
3. Power cycle device while connected
4. Access bootloader or emergency shell

### 2. Recovery Boot Mode
1. Hold recovery button during power-on
2. Device enters recovery mode with limited functionality  
3. Flash recovery firmware via USB or TFTP
4. Restore normal operation after recovery

### 3. Factory Reset
1. Access bootloader menu
2. Execute factory reset command
3. Device restores to known good state
4. Reconfigure device settings as needed

## Advanced Debugging Tools

### Network Analysis
- `tcpdump -i eth0 -w capture.pcap` - Capture network traffic
- `netstat -tuln` - Show listening ports
- `ss -tuln` - Modern replacement for netstat

### System Analysis  
- `strace -p <pid>` - Trace system calls for update process
- `ldd /usr/bin/update-client` - Check library dependencies
- `ps aux | grep update` - Monitor update processes

### Log Analysis
- `grep -i error /var/log/fota-update.log` - Find error messages
- `tail -f /var/log/syslog` - Monitor logs in real-time
- `journalctl -u update-service -f` - Follow service logs