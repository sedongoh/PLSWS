/*
 * Copyright (C) 2006 Google Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not
 * use this file except in compliance with the License. You may obtain a copy of
 * the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */

package idr.common.login.ssoutil;

/**
 * An exception class for when there's a problem handling SAML
 * messages.
 */
public class SamlException extends Exception {

  protected String message = "";

  public SamlException() {
  }

  public SamlException(Throwable e) {
    super(e.toString());
  }

  public SamlException(String message) {
    this.message = message;
  }

  public String getMessage() {
    return this.message;
  }

  public String toString() {
    return "SAML exception: " + message;
  }
}